import { useState, useEffect, useCallback } from 'react';
import { developerService } from '../service/developerService';

export const useMetrics = () => {
    const [metrics,   setMetrics]   = useState([]);
    const [total,     setTotal]     = useState(0);
    const [average,   setAverage]   = useState(0);
    const [loading,   setLoading]   = useState(true);
    const [saving,    setSaving]    = useState(false);
    const [error,     setError]     = useState('');
    const [formError, setFormError] = useState('');

    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const [m, t, a] = await Promise.all([
                developerService.getMetrics(),
                developerService.getTotalScore(),
                developerService.getAverageScore()
            ]);
            setMetrics(m || []);
            setTotal(t   || 0);
            setAverage(a || 0);
        } catch {
            setError('Failed to load metrics.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    const addMetric = useCallback(async (form) => {
        setSaving(true);
        setFormError('');
        try {
            await developerService.saveMetric({
                commitsCount: parseInt(form.commitsCount) || 0,
                prsCount:     parseInt(form.prsCount)     || 0,
                issuesCount:  parseInt(form.issuesCount)  || 0,
                metricDate:   form.metricDate             || null
            });
            await fetchAll();
            return true;
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to save metric.');
            return false;
        } finally {
            setSaving(false);
        }
    }, [fetchAll]);

    const removeMetric = useCallback(async (id) => {
        setError('');
        try {
            await developerService.deleteMetric(id);
            await fetchAll();
        } catch {
            setError('Failed to delete metric.');
        }
    }, [fetchAll]);

    const clearFormError = useCallback(() => setFormError(''), []);

    const latestMetric  = metrics[0] || null;
    const latestScore   = latestMetric
        ? parseFloat(latestMetric.productivityScore) : 0;

    const highestMetric = metrics.reduce((best, m) =>
        parseFloat(m.productivityScore) >
        parseFloat(best?.productivityScore || 0) ? m : best, null);

    const totalCommits  = metrics.reduce((acc, m) =>
        acc + (parseInt(m.commitsCount) || 0), 0);

    const totalPRs      = metrics.reduce((acc, m) =>
        acc + (parseInt(m.prsCount) || 0), 0);

    const totalIssues   = metrics.reduce((acc, m) =>
        acc + (parseInt(m.issuesCount) || 0), 0);

    return {
        metrics, total, average,
        loading, saving, error, formError,

        fetchAll, addMetric,
        removeMetric, clearFormError,

        latestMetric, latestScore,
        highestMetric, totalCommits,
        totalPRs, totalIssues,

        refetch: fetchAll
    };
};

export default useMetrics;