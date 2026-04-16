import { useState }        from 'react';
import Sidebar             from '../../components/common/Sidebar';
import Navbar              from '../../components/common/Navbar';
import StatCard            from '../../components/common/StatCard';
import LoadingSpinner      from '../../components/common/LoadingSpinner';
import ErrorMessage        from '../../components/common/ErrorMessage';
import TeamCard            from '../../components/manager/TeamCard';
import TeamForm            from '../../components/manager/TeamForm';
import useTeams            from '../../hooks/useTeams';

const TeamsPage = () => {
    const [showModal, setShowModal] = useState(false);
    const [editing,   setEditing]   = useState(null);

    const {
        teams, developers,
        loading, saving, error, formError,
        addTeam, editTeam, removeTeam,
        totalMembers, totalScore, avgScorePerTeam,
        clearFormError
    } = useTeams();

    const openCreate = () => {
        setEditing(null);
        clearFormError();
        setShowModal(true);
    };

    const openEdit = (team) => {
        setEditing(team);
        clearFormError();
        setShowModal(true);
    };

    const handleSave = async (form) => {
        const success = editing
            ? await editTeam(editing.id, form)
            : await addTeam(form);
        if (success) setShowModal(false);
    };

    const handleDelete = (id) => {
        if (!window.confirm('Delete this team?')) return;
        removeTeam(id);
    };

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Teams" />
            <div className="main-content">

                <div className="page-header d-flex justify-content-between
                                align-items-center">
                    <div>
                        <h2>Teams</h2>
                        <p>Create and manage your developer teams</p>
                    </div>
                    <button className="btn btn-primary"
                            onClick={openCreate}>
                        <i className="bi bi-plus-lg me-2" />
                        New Team
                    </button>
                </div>

                {error   && <ErrorMessage message={error} />}
                {loading ? <LoadingSpinner /> : (
                    <>
                        <div className="row g-4 mb-4">
                            <div className="col-sm-4">
                                <StatCard label="Total Teams"
                                          value={teams.length}
                                          icon="bi-diagram-3"
                                          variant="primary" />
                            </div>
                            <div className="col-sm-4">
                                <StatCard label="Total Members"
                                          value={totalMembers}
                                          icon="bi-people"
                                          variant="success" />
                            </div>
                            <div className="col-sm-4">
                                <StatCard label="Avg Score/Team"
                                          value={avgScorePerTeam}
                                          icon="bi-graph-up"
                                          variant="info" />
                            </div>
                        </div>

                        <div className="row g-4">
                            {teams.map(t => (
                                <div key={t.id}
                                     className="col-md-6 col-xl-4">
                                    <TeamCard
                                        team={t}
                                        onEdit={openEdit}
                                        onDelete={handleDelete} />
                                </div>
                            ))}
                            {teams.length === 0 && (
                                <div className="col-12 text-center
                                                text-muted py-5">
                                    <i className="bi bi-diagram-3
                                       d-block fs-1 mb-3 opacity-25" />
                                    <p className="fw-bold mb-2">
                                        No teams yet
                                    </p>
                                    <button
                                        className="btn btn-primary"
                                        onClick={openCreate}>
                                        <i className="bi bi-plus-lg me-2" />
                                        Create First Team
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            {showModal && (
                <TeamForm
                    editing={editing}
                    developers={developers}
                    onSave={handleSave}
                    onClose={() => setShowModal(false)}
                    saving={saving}
                    error={formError}
                />
            )}
        </div>
    );
};

export default TeamsPage;