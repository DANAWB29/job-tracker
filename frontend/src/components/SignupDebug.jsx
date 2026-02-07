import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password2: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [debugInfo, setDebugInfo] = useState('');

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setDebugInfo('Starting submission...');

        // Validation
        if (formData.password !== formData.password2) {
            setError('Passwords do not match');
            setDebugInfo('Validation failed: passwords do not match');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long');
            setDebugInfo('Validation failed: password too short');
            return;
        }

        setLoading(true);
        setDebugInfo('Sending request to /api/register/...');

        try {
            console.log('Sending registration request:', {
                username: formData.username,
                email: formData.email,
                password: '***'
            });

            const response = await api.post('/register/', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            console.log('Registration response:', response);
            setDebugInfo('Success! Redirecting...');

            // Show success message and redirect to login
            alert('Account created successfully! Please sign in.');
            navigate('/login');
        } catch (err) {
            console.error('Registration error:', err);
            console.error('Error response:', err.response);

            setDebugInfo(`Error: ${err.message}`);

            const errorData = err.response?.data;
            if (errorData) {
                console.log('Error data:', errorData);
                // Handle specific field errors
                if (errorData.username) {
                    setError(`Username: ${errorData.username[0]}`);
                } else if (errorData.email) {
                    setError(`Email: ${errorData.email[0]}`);
                } else if (errorData.password) {
                    setError(`Password: ${errorData.password[0]}`);
                } else {
                    setError(JSON.stringify(errorData));
                }
            } else {
                setError(`Registration failed: ${err.message}`);
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
        }}>
            <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ marginBottom: '0.5rem' }}>Create Account</h1>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>
                        Start tracking your job applications today
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    {error && <div className="error">{error}</div>}
                    {debugInfo && (
                        <div style={{
                            padding: '0.75rem',
                            background: '#e3f2fd',
                            borderRadius: '0.5rem',
                            marginBottom: '1rem',
                            fontSize: '0.875rem'
                        }}>
                            Debug: {debugInfo}
                        </div>
                    )}

                    <div className="form-group">
                        <label>Username *</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            autoFocus
                            placeholder="Choose a username"
                            minLength={3}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your.email@example.com (optional)"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password *</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="At least 8 characters"
                            minLength={8}
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password *</label>
                        <input
                            type="password"
                            name="password2"
                            value={formData.password2}
                            onChange={handleChange}
                            required
                            placeholder="Re-enter your password"
                            minLength={8}
                        />
                    </div>

                    <button type="submit" disabled={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div style={{
                    marginTop: '1.5rem',
                    textAlign: 'center',
                    paddingTop: '1.5rem',
                    borderTop: '1px solid var(--border)'
                }}>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ fontWeight: '600' }}>
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
