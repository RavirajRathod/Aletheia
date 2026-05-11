type user = {
  id: string;
  username: string;
  name: string;
  email: string;
};

type AuthState = {
  user: user | null;
  token: string | null;

  setAuth: (user: user, token: string) => void;

  logout: () => void;
};

export type { user, AuthState };