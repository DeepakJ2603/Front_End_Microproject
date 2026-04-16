import { useState, useEffect, useCallback } from 'react';
import {
    getMetrics,
    saveMetric,
    deleteMetric,
    getTotalScore,
    getAverageScore
} from '../api/developerApi';

const useMetrics = () => {

    const [metrics,   setMetrics]   = useState([]);
    const [total,     setTotal]     = useState(0);
    const [average,   setAverage]   = useState(0);
    const [loading,   setLoading]   = useState(true);
    const [saving,    setSaving]    = useState(false);
    const [error,     setError]     = useState('');
    const [formError, setFormError] = useState('');

    // ── Fetch all metrics + scores ────────────────────────────────────────────
    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const [m, t, a] = await Promise.all([
                getMetrics(),
                getTotalScore(),
                getAverageScore()
            ]);
            setMetrics(m.data.data  || []);
            setTotal(t.data.data    || 0);
            setAverage(a.data.data  || 0);
        } catch {
            setError('Failed to load metrics. Please try again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    // ── Save a new metric ─────────────────────────────────────────────────────
    const addMetric = useCallback(async (form) => {
        setSaving(true);
        setFormError('');
        try {
            await saveMetric({
                commitsCount: parseInt(form.commitsCount) || 0,
                prsCount:     parseInt(form.prsCount)     || 0,
                issuesCount:  parseInt(form.issuesCount)  || 0,
                metricDate:   form.metricDate             || null
            });
            await fetchAll();
            return true;   // ✅ success — caller can close modal
        } catch (err) {
            setFormError(
                err.response?.data?.message || 'Failed to save metric.'
            );
            return false;  // ❌ failure — keep modal open
        } finally {
            setSaving(false);
        }
    }, [fetchAll]);

    // ── Delete a metric ───────────────────────────────────────────────────────
    const removeMetric = useCallback(async (id) => {
        setError('');
        try {
            await deleteMetric(id);
            await fetchAll();
        } catch {
            setError('Failed to delete metric. Please try again.');
        }
    }, [fetchAll]);

    // ── Clear form error ──────────────────────────────────────────────────────
    const clearFormError = useCallback(() => setFormError(''), []);

    // ── Derived values ────────────────────────────────────────────────────────
    const latestMetric  = metrics[0]  || null;
    const latestScore   = latestMetric
        ? parseFloat(latestMetric.productivityScore)
        : 0;

    const highestMetric = metrics.reduce((best, m) =>
        parseFloat(m.productivityScore) > parseFloat(best?.productivityScore || 0)
            ? m : best, null
    );

    const totalCommits  = metrics.reduce((acc, m) =>
        acc + (parseInt(m.commitsCount) || 0), 0);

    const totalPRs      = metrics.reduce((acc, m) =>
        acc + (parseInt(m.prsCount) || 0), 0);

    const totalIssues   = metrics.reduce((acc, m) =>
        acc + (parseInt(m.issuesCount) || 0), 0);

    return {
        // ── State ─────────────────────────────────────────────────────────
        metrics,
        total,
        average,
        loading,
        saving,
        error,
        formError,

        // ── Actions ───────────────────────────────────────────────────────
        fetchAll,
        addMetric,
        removeMetric,
        clearFormError,

        // ── Derived ───────────────────────────────────────────────────────
        latestMetric,
        latestScore,
        highestMetric,
        totalCommits,
        totalPRs,
        totalIssues
    };
};

export default useMetrics;