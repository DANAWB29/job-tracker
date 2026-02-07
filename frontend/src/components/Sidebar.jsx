import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../auth/authService';
import { useState } from 'react';

export default function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isCollapsed, setIsCollapsed] = useState(false);

    function handleLogout() {
        logout();
        navigate('/login');
    }

    const menuItems = [
        { path: '/jobs', icon: '📊', label: 'Dashboard', description: 'View all applications' },
        { path: '/analytics', icon: '📈', label: 'Analytics', description: 'Track your progress' },
        { path: '/jobs/new', icon: '➕', label: 'Add Job', description: 'New application' },
    ];

    return (
        <div style={{
            width: isCollapsed ? '80px' : '280px',
            height: '100vh',
            background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
            position: 'fixed',
            left: 0,
            top: 0,
            display: 'flex',
            flexDirection: 'column',
            transition: 'width 0.3s ease',
            boxShadow: '4px 0 20px rgba(0, 0, 0, 0.1)',
            zIndex: 1000
        }}>
            {/* Logo Section */}
            <div style={{
                padding: '2rem 1.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                {!isCollapsed && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        animation: 'fadeIn 0.3s ease'
                    }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            backdropFilter: 'blur(10px)'
                        }}>
                            💼
                        </div>
                        <div>
                            <h2 style={{
                                margin: 0,
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                color: 'white'
                            }}>
                                Job Tracker
                            </h2>
                            <p style={{
                                margin: 0,
                                fontSize: '0.75rem',
                                color: 'rgba(255, 255, 255, 0.7)'
                            }}>
                                Track your career
                            </p>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        borderRadius: '8px',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'white',
                        fontSize: '1.2rem',
                        transition: 'all 0.2s'
                    }}
                >
                    {isCollapsed ? '→' : '←'}
                </button>
            </div>

            {/* Menu Items */}
            <nav style={{
                flex: 1,
                padding: '1.5rem 0',
                overflowY: 'auto'
            }}>
                {menuItems.map((item, index) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: isCollapsed ? '1rem' : '1rem 1.5rem',
                                margin: '0.25rem 1rem',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                background: isActive ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                                color: 'white',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                overflow: 'hidden',
                                animation: `slideIn 0.3s ease ${index * 0.1}s both`
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                    e.currentTarget.style.transform = 'translateX(5px)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.transform = 'translateX(0)';
                                }
                            }}
                        >
                            <div style={{
                                fontSize: '1.5rem',
                                minWidth: '32px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {item.icon}
                            </div>
                            {!isCollapsed && (
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontWeight: isActive ? '600' : '500',
                                        fontSize: '0.95rem',
                                        marginBottom: '0.125rem'
                                    }}>
                                        {item.label}
                                    </div>
                                    <div style={{
                                        fontSize: '0.75rem',
                                        color: 'rgba(255, 255, 255, 0.7)'
                                    }}>
                                        {item.description}
                                    </div>
                                </div>
                            )}
                            {isActive && (
                                <div style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: '4px',
                                    background: 'white',
                                    borderRadius: '0 4px 4px 0'
                                }} />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div style={{
                padding: '1.5rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
                <button
                    onClick={handleLogout}
                    style={{
                        width: '100%',
                        padding: isCollapsed ? '1rem' : '0.875rem 1.25rem',
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        borderRadius: '12px',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    <span style={{ fontSize: '1.2rem' }}>🚪</span>
                    {!isCollapsed && 'Logout'}
                </button>
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
        </div>
    );
}
