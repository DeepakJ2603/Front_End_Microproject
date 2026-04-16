import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';
import useAuth from '../components/auth/useAuth';

const LoginPage = () => {
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [error,    setError]    = useState('');
    const [loading,  setLoading]  = useState(false);
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await login(email, password);
            const data = res.data.data;
            loginUser(data);

            if (data.role === 'ROLE_SUPER_ADMIN') navigate('/admin');
            else if (data.role === 'ROLE_MANAGER') navigate('/manager');
            else navigate('/developer');

        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card card">
                <div className="card-body">

                    <div className="login-logo">
                        <i className="bi bi-lightning-charge-fill" />
                    </div>

                    <h4 className="text-center fw-bold mb-1">
                        DevDashboard
                    </h4>
                    <p className="text-center text-muted mb-4"
                       style={{ fontSize: 13 }}>
                        Sign in to your account
                    </p>

                    {error && (
                        <div className="alert alert-danger py-2 d-flex
                                        align-items-center gap-2"
                             style={{ fontSize: 13 }}>
                            <i className="bi bi-exclamation-circle" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-envelope" />
                                </span>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Password</label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-lock" />
                                </span>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}>
                            {loading
                                ? <><span className="spinner-border
                                          spinner-border-sm me-2" />
                                    Signing in...</>
                                : <><i className="bi bi-box-arrow-in-right
                                       me-2" />Sign In</>
                            }
                        </button>
                    </form>

                    <hr className="my-4" />
                    <a href="http://localhost:8080/oauth2/authorization/github"
                       className="btn btn-dark w-100">
                        <i className="bi bi-github me-2" />
                        Continue with GitHub
                    </a>

                    <p className="text-center text-muted mt-3 mb-0"
                       style={{ fontSize: 12 }}>
                        GitHub login is for Developers only
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;