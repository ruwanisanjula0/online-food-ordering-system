export const isLoggedIn = (): boolean => {
  return localStorage.getItem("token") !== null;
};

export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

export const setToken = (token: string): void => {
  localStorage.setItem("token", token);
};

export const logout = (): void => {
  localStorage.removeItem("token");
};