import { useEffect, useState } from 'react';
import Sidebar        from '../../components/common/Sidebar';
import Navbar         from '../../components/common/Navbar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage   from '../../components/common/ErrorMessage';
import ManagerTable   from '../../components/admin/ManagerTable';
import ManagerForm    from '../../components/admin/ManagerForm';
import {
    getManagers, createManager,
    updateManager, deleteManager
} from '../../api/adminApi';

const ManagersPage = () => {
    const [managers,  setManagers]  = useState([]);
    const [loading,   setLoading]   = useState(true);
    const [error,     setError]     = useState('');
    const [formError, setFormError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editing,   setEditing]   = useState(null);
    const [saving,    setSaving]    = useState(false);

    const fetchManagers = () => {
        setLoading(true);
        getManagers()
            .then(r => setManagers(r.data.data))
            .catch(() => setError('Failed to load managers'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchManagers(); }, []);

    const openCreate = () => {
        setEditing(null);
        setFormError('');
        setShowModal(true);
    };

    const openEdit = (m) => {
        setEditing(m);
        setFormError('');
        setShowModal(true);
    };

    const handleSave = async (form) => {
        setSaving(true);
        setFormError('');
        try {
            if (editing) await updateManager(editing.id, form);
            else         await createManager(form);
            setShowModal(false);
            fetchManagers();
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to save manager');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this manager?')) return;
        try {
            await deleteManager(id);
            fetchManagers();
        } catch {
            setError('Failed to delete manager');
        }
    };

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Managers" />
            <div className="main-content">

                <div className="page-header d-flex justify-content-between
                                align-items-center">
                    <div>
                        <h2>Managers</h2>
                        <p>Create and manage manager accounts</p>
                    </div>
                    <button className="btn btn-primary"
                            onClick={openCreate}>
                        <i className="bi bi-plus-lg me-2" />
                        Add Manager
                    </button>
                </div>

                {error   && <ErrorMessage message={error} />}
                {loading ? <LoadingSpinner /> : (
                    <ManagerTable
                        managers={managers}
                        onEdit={openEdit}
                        onDelete={handleDelete}
                    />
                )}
            </div>

            {showModal && (
                <ManagerForm
                    editing={editing}
                    onSave={handleSave}
                    onClose={() => setShowModal(false)}
                    saving={saving}
                    error={formError}
                />
            )}
        </div>
    );
};

export default ManagersPage;