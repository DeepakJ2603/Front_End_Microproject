import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useAuth from '../components/auth/useAuth';
import LoadingSpinner from '../components/common/LoadingSpinner';

const OAuth2CallbackPage = () => {
  const [params] = useSearchParams();
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;
    handledRef.current = true;

    const token = params.get('token');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    const role      = params.get('role');
    const userId    = params.get('userId');
    const email     = params.get('email');
    const fullName  = params.get('fullName');
    const avatarUrl = params.get('avatarUrl');

    loginUser({
      token,
      role,
      userId,
      email: email ? decodeURIComponent(email) : null,
      fullName: fullName ? decodeURIComponent(fullName) : null,
      avatarUrl: avatarUrl ? decodeURIComponent(avatarUrl) : null,
    });

    navigate('/developer', { replace: true });

  }, [params, loginUser, navigate]);

  return <LoadingSpinner fullscreen />;
};

export default OAuth2CallbackPage;