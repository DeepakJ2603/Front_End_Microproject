import { useState, useEffect, useCallback } from 'react';
import { managerService } from '../service/managerService';

export const useTeams = (all = false) => {
    const [teams,      setTeams]      = useState([]);
    const [developers, setDevelopers] = useState([]);
    const [activeTeam, setActiveTeam] = useState(null);
    const [loading,    setLoading]    = useState(true);
    const [teamLoading,setTeamLoading]= useState(false);
    const [saving,     setSaving]     = useState(false);
    const [addingId,   setAddingId]   = useState(null);
    const [error,      setError]      = useState('');
    const [formError,  setFormError]  = useState('');

    const fetchTeams = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const [t, d] = await Promise.all([
                all
                    ? managerService.getAllTeams()
                    : managerService.getMyTeams(),
                managerService.getDevelopers()
            ]);
            setTeams(t      || []);
            setDevelopers(d || []);
        } catch {
            setError('Failed to load teams.');
        } finally {
            setLoading(false);
        }
    }, [all]);

    useEffect(() => { fetchTeams(); }, [fetchTeams]);

    const fetchTeamById = useCallback(async (id) => {
        setTeamLoading(true);
        setError('');
        try {
            const [t, d] = await Promise.all([
                managerService.getTeamById(id),
                managerService.getDevelopers()
            ]);
            setActiveTeam(t   || null);
            setDevelopers(d   || []);
        } catch {
            setError('Failed to load team details.');
        } finally {
            setTeamLoading(false);
        }
    }, []);

    const addTeam = useCallback(async (form) => {
        setSaving(true);
        setFormError('');
        try {
            await managerService.createTeam(form);
            await fetchTeams();
            return true;
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to create team.');
            return false;
        } finally {
            setSaving(false);
        }
    }, [fetchTeams]);

    const editTeam = useCallback(async (id, form) => {
        setSaving(true);
        setFormError('');
        try {
            await managerService.updateTeam(id, form);
            await fetchTeams();
            return true;
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to update team.');
            return false;
        } finally {
            setSaving(false);
        }
    }, [fetchTeams]);

    const removeTeam = useCallback(async (id) => {
        setError('');
        try {
            await managerService.deleteTeam(id);
            await fetchTeams();
        } catch {
            setError('Failed to delete team.');
        }
    }, [fetchTeams]);

    const addTeamMember = useCallback(async (teamId, devId) => {
        setAddingId(devId);
        setError('');
        try {
            await managerService.addMember(teamId, devId);
            if (activeTeam?.id === parseInt(teamId)) {
                await fetchTeamById(teamId);
            } else {
                await fetchTeams();
            }
        } catch {
            setError('Failed to add member.');
        } finally {
            setAddingId(null);
        }
    }, [activeTeam, fetchTeams, fetchTeamById]);

    const removeTeamMember = useCallback(async (teamId, devId) => {
        setError('');
        try {
            await managerService.removeMember(teamId, devId);
            if (activeTeam?.id === parseInt(teamId)) {
                await fetchTeamById(teamId);
            } else {
                await fetchTeams();
            }
        } catch {
            setError('Failed to remove member.');
        }
    }, [activeTeam, fetchTeams, fetchTeamById]);

    const clearFormError = useCallback(() => setFormError(''), []);
    const clearError     = useCallback(() => setError(''),     []);

    const totalMembers = teams.reduce((acc, t) =>
        acc + (t.members?.length || 0), 0);

    const totalScore = teams.reduce((acc, t) =>
        acc + parseFloat(t.totalProductivityScore || 0), 0);

    const avgScorePerTeam = teams.length
        ? (totalScore / teams.length).toFixed(1)
        : '0.0';

    const availableDevelopers = activeTeam
        ? developers.filter(d =>
              !activeTeam.members?.map(m => m.id).includes(d.id))
        : developers;

    return {
        teams, developers, activeTeam,
        loading, teamLoading, saving,
        addingId, error, formError,

        fetchTeams, fetchTeamById,
        addTeam, editTeam, removeTeam,
        addTeamMember, removeTeamMember,
        clearFormError, clearError,

        totalMembers, totalScore,
        avgScorePerTeam, availableDevelopers,

        refetch: fetchTeams
    };
};

export default useTeams;