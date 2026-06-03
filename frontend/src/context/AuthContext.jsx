import { useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/appConstants';
import { getStorageItem, removeStorageItem, setStorageItem } from '../utils/storage';
import { AuthContextValue } from './AuthContextValue';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStorageItem(STORAGE_KEYS.AUTH_USER));
  const [token, setToken] = useState(() => getStorageItem(STORAGE_KEYS.AUTH_TOKEN));

  const login = (authData) => {
    const nextUser = authData.user ?? authData;
    const nextToken = authData.token ?? 'demo-token';

    setUser(nextUser);
    setToken(nextToken);
    setStorageItem(STORAGE_KEYS.AUTH_USER, nextUser);
    setStorageItem(STORAGE_KEYS.AUTH_TOKEN, nextToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    removeStorageItem(STORAGE_KEYS.AUTH_USER);
    removeStorageItem(STORAGE_KEYS.AUTH_TOKEN);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, user],
  );

  return <AuthContextValue.Provider value={value}>{children}</AuthContextValue.Provider>;
};
