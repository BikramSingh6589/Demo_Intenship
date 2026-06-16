const TOKEN_KEY = 'app_token_v1';
const USER_KEY = 'app_user_v1';

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const setUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = () => {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const removeUser = () => localStorage.removeItem(USER_KEY);

export default { setToken, getToken, removeToken, setUser, getUser, removeUser };
