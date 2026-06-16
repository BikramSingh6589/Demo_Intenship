import { useEffect, useState } from 'react';
import { AuthContextValue } from './AuthContextValue';
import * as authService from '../services/authService';
import { setToken, getToken, setUser, getUser, removeToken, removeUser } from '../utils/tokenStorage';

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(getUser());
  const [loading, setLoading] = useState(false);

  const isAuthenticated = Boolean(getToken());

  useEffect(() => {
    const init = async () => {
      const token = getToken();
      if (token && !user) {
        try {
          const { data } = await authService.getProfile();
          setUserState(data);
          setUser(data);
        } catch (err) {
          removeToken();
          removeUser();
        }
      }
    };
    init();
  }, []);

  const saveAuth = (token, userData) => {
    setToken(token);
    setUser(userData);
    setUserState(userData);
  };

  const logout = () => {
    removeToken();
    removeUser();
    setUserState(null);
  };

  return (
    <AuthContextValue.Provider value={{ user, setUser: setUserState, loading, setLoading, isAuthenticated, saveAuth, logout }}>
      {children}
    </AuthContextValue.Provider>
  );
};

export default AuthProvider;

