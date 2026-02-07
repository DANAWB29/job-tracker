import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from './Navbar';

export default function Analytics() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/jobs/')
            .then(({ data }) => setJobs(data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ color: 'var(--text-light)' }}>Loading analytics...</p>
                </div>
            </>
        );
    }

    const stats = {
        total: jobs.length,
        applied: jobs.filter(j => j.status === 'applied').length,
        interview: jobs.filter(j => j.status === 'interview').length,
        offer: jobs.filter(j => j.status === 'offer').length,
        rejected: jobs.filter(j => j.status === 'rejected').length,
    };

    const successRate = stats.total > 0 ? ((stats.offer / stats.total) * 100).toFixed(1) : 0;
    const interviewRate = stats.total > 0 ? (((stats.interview + stats.offer) / stats.total) * 100).toFixed(1) : 0;
    const rejectionRate = stats.total > 0 ? ((stats.rejected / stats.total) * 100).toFixed(1) : 0;

    // Get recent applications (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentJobs = jobs.filter(j => new Date(j.applied_date) >= sevenDaysAgo);

    // Get companies
    const companies = [...new Set(jobs.map(j => j.company))];

    // Get applications by month
    const monthlyData = jobs.reduce((acc, job) => {
        const month = new Date(job.applied_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        acc[month] = (acc[month] || 0) + 1;
        return acc;
    }, {});

    return (
        <>
            <Navbar />
            <div className="container" style={{ maxWidth: '1200px', paddingTop: '2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ marginBottom: '0.5rem' }}>Analytics Dashboard</h1>
                    <p style={{ color: 'var(--text-light)' }}>
                        Track your job search progress and insights
                    </p>
                </div>

                {jobs.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
                            No data yet. Start adding job applications to see analytics!
                        </p>
                        <Link to="/jobs/new">
                            <button>Add Your First Job</button>
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Key Metrics */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2rem'
                        }}>
                            <div className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                                    {stats.total}
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Total Applications</div>
                            </div>

                            <div className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#059669', marginBottom: '0.5rem' }}>
                                    {successRate}%
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Success Rate</div>
                            </div>

                            <div className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#d97706', marginBottom: '0.5rem' }}>
                                    {interviewRate}%
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Interview Rate</div>
                            </div>

                            <div className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#2563eb', marginBottom: '0.5rem' }}>
                                    {recentJobs.length}
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Last 7 Days</div>
                            </div>
                        </div>

                        {/* Status Breakdown */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                            <div className="card">
                                <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Application Status</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontSize: '0.875rem' }}>Applied</span>
                                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{stats.applied}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{
                                                height: '100%',
                                                width: `${stats.total > 0 ? (stats.applied / stats.total) * 100 : 0}%`,
                                                background: '#2563eb',
                                                transition: 'width 0.3s'
                                            }} />
                                        </div>
                                    </div>

                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontSize: '0.875rem' }}>Interview</span>
                                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{stats.interview}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{
                                                height: '100%',
                                                width: `${stats.total > 0 ? (stats.interview / stats.total) * 100 : 0}%`,
                                                background: '#d97706',
                                                transition: 'width 0.3s'
                                            }} />
                                        </div>
                                    </div>

                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontSize: '0.875rem' }}>Offer</span>
                                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{stats.offer}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{
                                                height: '100%',
                                                width: `${stats.total > 0 ? (stats.offer / stats.total) * 100 : 0}%`,
                                                background: '#059669',
                                                transition: 'width 0.3s'
                                            }} />
                                        </div>
                                    </div>

                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                            <span style={{ fontSize: '0.875rem' }}>Rejected</span>
                                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{stats.rejected}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--bg)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{
                                                height: '100%',
                                                width: `${stats.total > 0 ? (stats.rejected / stats.total) * 100 : 0}%`,
                                                background: '#dc2626',
                                                transition: 'width 0.3s'
                                            }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card">
                                <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Quick Stats</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Companies Applied</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{companies.length}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Active Applications</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{stats.applied + stats.interview}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Rejection Rate</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{rejectionRate}%</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg)', borderRadius: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>Avg. per Week</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>
                                            {(recentJobs.length / 1).toFixed(1)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Monthly Trend */}
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Applications by Month</h3>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', height: '200px' }}>
                                {Object.entries(monthlyData).map(([month, count]) => {
                                    const maxCount = Math.max(...Object.values(monthlyData));
                                    const height = (count / maxCount) * 100;
                                    return (
                                        <div key={month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>
                                                {count}
                                            </div>
                                            <div style={{
                                                width: '100%',
                                                height: `${height}%`,
                                                background: 'linear-gradient(to top, var(--primary), rgba(79, 70, 229, 0.5))',
                                                borderRadius: '4px 4px 0 0',
                                                minHeight: '20px',
                                                transition: 'height 0.3s'
                                            }} />
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', textAlign: 'center' }}>
                                                {month}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Top Companies */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Companies ({companies.length})</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {companies.slice(0, 20).map(company => (
                                    <span key={company} style={{
                                        padding: '0.5rem 1rem',
                                        background: 'var(--bg)',
                                        borderRadius: '9999px',
                                        fontSize: '0.875rem',
                                        color: 'var(--text)'
                                    }}>
                                        {company}
                                    </span>
                                ))}
                                {companies.length > 20 && (
                                    <span style={{
                                        padding: '0.5rem 1rem',
                                        background: 'var(--bg)',
                                        borderRadius: '9999px',
                                        fontSize: '0.875rem',
                                        color: 'var(--text-light)'
                                    }}>
                                        +{companies.length - 20} more
                                    </span>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
