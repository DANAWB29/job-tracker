import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Layout from './Layout';
import EditJobModal from './EditJobModal';

export default function JobsList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingJob, setEditingJob] = useState(null);

  useEffect(() => {
    loadJobs();
  }, []);

  function loadJobs() {
    api.get('/jobs/')
      .then(({ data }) => setJobs(data))
      .catch((err) => setError(err.response?.data?.detail || 'Failed to load jobs'))
      .finally(() => setLoading(false));
  }

  function handleUpdate(updatedJob, deletedId) {
    if (deletedId) {
      // Job was deleted
      setJobs(jobs.filter(j => j.id !== deletedId));
    } else {
      // Job was updated
      setJobs(jobs.map(j => j.id === updatedJob.id ? updatedJob : j));
    }
  }

  const filteredJobs = jobs.filter(job => {
    const matchesFilter = filter === 'all' || job.status === filter;
    const matchesSearch = searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'applied').length,
    interview: jobs.filter(j => j.status === 'interview').length,
    offer: jobs.filter(j => j.status === 'offer').length,
    rejected: jobs.filter(j => j.status === 'rejected').length,
  };

  if (loading) {
    return (
      <Layout>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="loading"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container" style={{ maxWidth: '1400px', padding: '2.5rem' }}>
        {error && <div className="error">{error}</div>}

        {/* Welcome Section with Animation */}
        <div style={{ marginBottom: '2.5rem', animation: 'fadeIn 0.5s ease' }}>
          <h1 style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>
            Welcome Back! 👋
          </h1>
          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
            Track and manage your job applications in one place
          </p>
        </div>

        {/* Statistics Cards with Gradient */}
        {jobs.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {[
              { key: 'all', label: 'Total', value: stats.total, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '📊' },
              { key: 'applied', label: 'Applied', value: stats.applied, gradient: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)', icon: '📝' },
              { key: 'interview', label: 'Interview', value: stats.interview, gradient: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)', icon: '💼' },
              { key: 'offer', label: 'Offer', value: stats.offer, gradient: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)', icon: '🎉' },
              { key: 'rejected', label: 'Rejected', value: stats.rejected, gradient: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)', icon: '❌' }
            ].map((stat, index) => (
              <div
                key={stat.key}
                onClick={() => setFilter(stat.key)}
                style={{
                  background: stat.gradient,
                  borderRadius: '20px',
                  padding: '2rem 1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: filter === stat.key ? '3px solid white' : 'none',
                  boxShadow: filter === stat.key ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 6px rgba(0, 0, 0, 0.1)',
                  transform: filter === stat.key ? 'scale(1.05)' : 'scale(1)',
                  animation: `fadeIn 0.5s ease ${index * 0.1}s both`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (filter !== stat.key) {
                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 8px 12px rgba(0, 0, 0, 0.15)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (filter !== stat.key) {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                  }
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  fontSize: '4rem',
                  opacity: 0.2
                }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem', position: 'relative' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: '600', position: 'relative' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Search Bar with Icon */}
        {jobs.length > 0 && (
          <div style={{ marginBottom: '2rem', animation: 'slideIn 0.5s ease' }}>
            <div style={{ position: 'relative', maxWidth: '500px' }}>
              <span style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '1.2rem'
              }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Search by job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  paddingLeft: '3rem',
                  fontSize: '0.95rem'
                }}
              />
            </div>
          </div>
        )}

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h2 style={{ marginBottom: '1rem', color: 'var(--text)' }}>
              {jobs.length === 0 ? 'No Applications Yet' : 'No Results Found'}
            </h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              {jobs.length === 0
                ? 'Start tracking your job applications today!'
                : filter === 'all'
                  ? 'Try adjusting your search terms'
                  : `No ${filter} applications found`}
            </p>
            <Link to="/jobs/new">
              <button style={{ fontSize: '1rem', padding: '1rem 2rem' }}>
                ➕ Add Your First Job
              </button>
            </Link>
          </div>
        ) : (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              animation: 'fadeIn 0.5s ease'
            }}>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', fontWeight: '600' }}>
                📋 Showing {filteredJobs.length} of {jobs.length} applications
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {filteredJobs.map((job, index) => (
                <div
                  key={job.id}
                  className="card"
                  style={{
                    animation: `slideIn 0.3s ease ${index * 0.05}s both`,
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '4px',
                    height: '100%',
                    background: job.status === 'applied' ? '#4299e1' :
                      job.status === 'interview' ? '#ed8936' :
                        job.status === 'offer' ? '#48bb78' : '#f56565'
                  }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem', paddingLeft: '1rem' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text)' }}>
                        {job.title}
                      </h3>
                      <p style={{ color: 'var(--text-light)', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>🏢</span>
                        {job.company}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span className={`badge ${job.status}`}>{job.status}</span>
                      <button
                        onClick={() => setEditingJob(job)}
                        className="secondary"
                        style={{
                          padding: '0.5rem 1rem',
                          fontSize: '0.875rem'
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-light)', paddingLeft: '1rem' }}>
                    <span style={{ fontSize: '1.1rem' }}>📅</span>
                    Applied on {new Date(job.applied_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                  {job.notes && (
                    <p style={{
                      marginTop: '1rem',
                      padding: '1rem',
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                      borderRadius: '12px',
                      fontSize: '0.9rem',
                      color: 'var(--text)',
                      lineHeight: '1.6',
                      borderLeft: '3px solid var(--primary)',
                      marginLeft: '1rem'
                    }}>
                      💭 {job.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Edit Modal */}
      {editingJob && (
        <EditJobModal
          job={editingJob}
          onClose={() => setEditingJob(null)}
          onUpdate={handleUpdate}
        />
      )}
    </Layout>
  );
}

