import { useState } from 'react';
import api from '../api/axios';

const STATUS_OPTIONS = [
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
];

export default function EditJobModal({ job, onClose, onUpdate }) {
    const [formData, setFormData] = useState({
        title: job.title,
        company: job.company,
        status: job.status,
        applied_date: job.applied_date,
        notes: job.notes || ''
    });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            const { data } = await api.put(`/jobs/${job.id}/`, formData);
            onUpdate(data);
            onClose();
        } catch (err) {
            const msg = err.response?.data;
            const text = typeof msg === 'object' ? JSON.stringify(msg) : (msg || 'Failed to update job');
            setError(text);
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete() {
        if (!window.confirm('Are you sure you want to delete this job application?')) {
            return;
        }

        setSubmitting(true);
        try {
            await api.delete(`/jobs/${job.id}/`);
            onUpdate(null, job.id); // Signal deletion
            onClose();
        } catch (err) {
            setError('Failed to delete job');
            setSubmitting(false);
        }
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '1rem',
            animation: 'fadeIn 0.3s ease'
        }}>
            <div className="card" style={{
                maxWidth: '600px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                animation: 'slideIn 0.3s ease'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem'
                }}>
                    <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Edit Job Application</h2>
                    <button
                        onClick={onClose}
                        className="secondary"
                        style={{
                            width: '40px',
                            height: '40px',
                            padding: 0,
                            borderRadius: '50%',
                            fontSize: '1.2rem'
                        }}
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && <div className="error">{error}</div>}

                    <div className="form-group">
                        <label>Job Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            placeholder="e.g. Senior Frontend Developer"
                        />
                    </div>

                    <div className="form-group">
                        <label>Company *</label>
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            required
                            maxLength={100}
                            placeholder="e.g. Google"
                        />
                    </div>

                    <div className="form-group">
                        <label>Status *</label>
                        <select name="status" value={formData.status} onChange={handleChange}>
                            {STATUS_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>
                        <p style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-light)',
                            marginTop: '0.5rem'
                        }}>
                            💡 Update status as you progress: Applied → Interview → Offer/Rejected
                        </p>
                    </div>

                    <div className="form-group">
                        <label>Applied Date *</label>
                        <input
                            type="date"
                            name="applied_date"
                            value={formData.applied_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Add interview feedback, follow-up dates, or any other notes..."
                        />
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        marginTop: '1.5rem',
                        paddingTop: '1.5rem',
                        borderTop: '2px solid var(--border)'
                    }}>
                        <button
                            type="submit"
                            disabled={submitting}
                            style={{ flex: 1 }}
                        >
                            {submitting ? 'Saving...' : '💾 Save Changes'}
                        </button>
                        <button
                            type="button"
                            className="secondary"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={submitting}
                            style={{
                                background: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
                                padding: '0.75rem 1rem'
                            }}
                        >
                            🗑️
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
