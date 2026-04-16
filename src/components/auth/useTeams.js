import { useState, useEffect, useCallback } from 'react';
import {
    getMyTeams,
    getAllTeams,
    getTeamById,
    createTeam,
    updateTeam,
    deleteTeam,
    addMember,
    removeMember,
    getDevelopers
} from '../api/managerApi';

const useTeams = ({ loadAll = false } = {}) => {

    const [teams,      setTeams]      = useState([]);
    const [developers, setDevelopers] = useState([]);
    const [activeTeam, setActiveTeam] = useState(null);
    const [loading,    setLoading]    = useState(true);
    const [teamLoading,setTeamLoading]= useState(false);
    const [saving,     setSaving]     = useState(false);
    const [addingId,   setAddingId]   = useState(null);
    const [error,      setError]      = useState('');
    const [formError,  setFormError]  = useState('');

    // ── Fetch all teams + developers ──────────────────────────────────────────
    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const [t, d] = await Promise.all([
                loadAll ? getAllTeams() : getMyTeams(),
                getDevelopers()
            ]);
            setTeams(t.data.data      || []);
            setDevelopers(d.data.data || []);
        } catch {
            setError('Failed to load teams. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [loadAll]);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    // ── Fetch single team by ID ───────────────────────────────────────────────
    const fetchTeamById = useCallback(async (id) => {
        setTeamLoading(true);
        setError('');
        try {
            const [t, d] = await Promise.all([
                getTeamById(id),
                getDevelopers()
            ]);
            setActiveTeam(t.data.data   || null);
            setDevelopers(d.data.data   || []);
        } catch {
            setError('Failed to load team details.');
        } finally {
            setTeamLoading(false);
        }
    }, []);

    // ── Create team ───────────────────────────────────────────────────────────
    const addTeam = useCallback(async (form) => {
        setSaving(true);
        setFormError('');
        try {
            await createTeam(form);
            await fetchAll();
            return true;   // ✅ success
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to create team.'
            );
            return false;  // ❌ failure
        } finally {
            setSaving(false);
        }
    }, [fetchAll]);

    // ── Update team ───────────────────────────────────────────────────────────
    const editTeam = useCallback(async (id, form) => {
        setSaving(true);
        setFormError('');
        try {
            await updateTeam(id, form);
            await fetchAll();
            return true;
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to update team.'
            );
            return false;
        } finally {
            setSaving(false);
        }
    }, [fetchAll]);

    // ── Delete team ───────────────────────────────────────────────────────────
    const removeTeam = useCallback(async (id) => {
        setError('');
        try {
            await deleteTeam(id);
            await fetchAll();
        } catch {
            setError('Failed to delete team. Please try again.');
        }
    }, [fetchAll]);

    // ── Add member to team ────────────────────────────────────────────────────
    const addTeamMember = useCallback(async (teamId, devId) => {
        setAddingId(devId);
        setError('');
        try {
            await addMember(teamId, devId);
            // refresh active team if viewing detail page
            if (activeTeam?.id === parseInt(teamId)) {
                await fetchTeamById(teamId);
            } else {
                await fetchAll();
            }
        } catch {
            setError('Failed to add member. Please try again.');
        } finally {
            setAddingId(null);
        }
    }, [activeTeam, fetchAll, fetchTeamById]);

    // ── Remove member from team ───────────────────────────────────────────────
    const removeTeamMember = useCallback(async (teamId, devId) => {
        setError('');
        try {
            await removeMember(teamId, devId);
            if (activeTeam?.id === parseInt(teamId)) {
                await fetchTeamById(teamId);
            } else {
                await fetchAll();
            }
        } catch {
            setError('Failed to remove member. Please try again.');
        }
    }, [activeTeam, fetchAll, fetchTeamById]);

    // ── Clear errors ──────────────────────────────────────────────────────────
    const clearFormError = useCallback(() => setFormError(''), []);
    const clearError     = useCallback(() => setError(''),     []);

    // ── Derived values ────────────────────────────────────────────────────────
    const totalMembers = teams.reduce((acc, t) =>
        acc + (t.members?.length || 0), 0);

    const totalScore   = teams.reduce((acc, t) =>
        acc + parseFloat(t.totalProductivityScore || 0), 0);

    const avgScorePerTeam = teams.length
        ? (totalScore / teams.length).toFixed(1)
        : '0.0';

    // Developers NOT in the active team — used in TeamDetailPage
    const availableDevelopers = activeTeam
        ? developers.filter(d =>
              !activeTeam.members?.map(m => m.id).includes(d.id))
        : developers;

    return {
        // ── State ─────────────────────────────────────────────────────────
        teams,
        developers,
        activeTeam,
        loading,
        teamLoading,
        saving,
        addingId,
        error,
        formError,

        // ── Actions ───────────────────────────────────────────────────────
        fetchAll,
        fetchTeamById,
        addTeam,
        editTeam,
        removeTeam,
        addTeamMember,
        removeTeamMember,
        clearFormError,
        clearError,

        // ── Derived ───────────────────────────────────────────────────────
        totalMembers,
        totalScore,
        avgScorePerTeam,
        availableDevelopers
    };
};

export default useTeams;