import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Navbar from './Navbar';

const STATUS_OPTIONS = [
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

export default function JobForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState('applied');
  const [applied_date, setApplied_date] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.post('/jobs/', { title, company, status, applied_date, notes });
      navigate('/jobs', { replace: true });
    } catch (err) {
      const msg = err.response?.data;
      const text = typeof msg === 'object' ? JSON.stringify(msg) : (msg || 'Failed to create job');
      setError(text);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="container" style={{ maxWidth: '600px', paddingTop: '2rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ marginBottom: '0.5rem' }}>Add New Job Application</h1>
          <p style={{ color: 'var(--text-light)' }}>
            Track a new job opportunity
          </p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit}>
            {error && <div className="error">{error}</div>}

            <div className="form-group">
              <label>Job Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={100}
                placeholder="e.g. Senior Frontend Developer"
              />
            </div>

            <div className="form-group">
              <label>Company *</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                maxLength={100}
                placeholder="e.g. Google"
              />
            </div>

            <div className="form-group">
              <label>Status *</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {STATUS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Applied Date *</label>
              <input
                type="date"
                value={applied_date}
                onChange={(e) => setApplied_date(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Add any additional notes about this application..."
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="submit" disabled={submitting} style={{ flex: 1 }}>
                {submitting ? 'Saving...' : 'Save Application'}
              </button>
              <button type="button" className="secondary" onClick={() => navigate('/jobs')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
