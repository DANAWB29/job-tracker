import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../auth/authService';

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login');
    }

    return (
        <nav style={{
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            padding: '0 2rem',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '64px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <Link to="/jobs" style={{ textDecoration: 'none' }}>
                        <h2 style={{
                            margin: 0,
                            fontSize: '1.25rem',
                            fontWeight: '700',
                            color: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <span style={{ fontSize: '1.5rem' }}>💼</span>
                            Job Tracker
                        </h2>
                    </Link>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link
                            to="/jobs"
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                textDecoration: 'none',
                                color: location.pathname === '/jobs' ? 'var(--primary)' : 'var(--text-light)',
                                background: location.pathname === '/jobs' ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                                fontWeight: location.pathname === '/jobs' ? '600' : '500',
                                fontSize: '0.875rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Dashboard
                        </Link>
                        <Link
                            to="/analytics"
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                textDecoration: 'none',
                                color: location.pathname === '/analytics' ? 'var(--primary)' : 'var(--text-light)',
                                background: location.pathname === '/analytics' ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                                fontWeight: location.pathname === '/analytics' ? '600' : '500',
                                fontSize: '0.875rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            Analytics
                        </Link>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/jobs/new">
                        <button style={{ fontSize: '0.875rem' }}>
                            + Add Job
                        </button>
                    </Link>
                    <button
                        className="secondary"
                        onClick={handleLogout}
                        style={{ fontSize: '0.875rem' }}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
