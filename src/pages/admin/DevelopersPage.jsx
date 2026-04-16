import { useEffect, useState } from 'react';
import Sidebar        from '../../components/common/Sidebar';
import Navbar         from '../../components/common/Navbar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage   from '../../components/common/ErrorMessage';
import DeveloperTable from '../../components/admin/DeveloperTable';
import { getDevelopers, deleteDeveloper } from '../../api/adminApi';

const DevelopersPage = () => {
    const [developers, setDevelopers] = useState([]);
    const [loading,    setLoading]    = useState(true);
    const [error,      setError]      = useState('');

    const fetchDevelopers = () => {
        setLoading(true);
        getDevelopers()
            .then(r => setDevelopers(r.data.data))
            .catch(() => setError('Failed to load developers'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchDevelopers(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this developer?')) return;
        try {
            await deleteDeveloper(id);
            fetchDevelopers();
        } catch {
            setError('Failed to delete developer');
        }
    };

    return (
        <div className="main-layout">
            <Sidebar />
            <Navbar title="Developers" />
            <div className="main-content">

                <div className="page-header">
                    <h2>Developers</h2>
                    <p>All developers registered via GitHub OAuth</p>
                </div>

                {error   && <ErrorMessage message={error} />}
                {loading ? <LoadingSpinner /> : (
                    <DeveloperTable
                        developers={developers}
                        onDelete={handleDelete}
                    />
                )}
            </div>
        </div>
    );
};

export default DevelopersPage;