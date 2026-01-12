import { useEffect, useState } from 'react';
import { AuthContext, type AuthUser } from './AuthContext';
import { searchPeople } from '../api/api';
import { getUser, saveUser, clearUser } from '../utils/storage';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    getUser<AuthUser>()
  );

  useEffect(() => {
    if (user) saveUser(user);
    else clearUser();
  }, [user]);

  async function login(username: string, password: string) {
  const people = await searchPeople(username);

  const match = people.find(
    (person) =>
      person.name === username &&
      person.birth_year === password
  );

  if (!match) {
    throw new Error('Invalid username or password');
  }

  setUser({ name: match.name });
}

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
