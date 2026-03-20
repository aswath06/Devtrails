import { createContext, useState, useContext } from 'react';
import { mockUser } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = (email, password) => {
    setIsLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser(mockUser);
        setIsLoading(false);
        resolve(mockUser);
      }, 1000);
    });
  };

  const signup = (name, email, password, platform) => {
    setIsLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { ...mockUser, name, email, platform };
        setUser(newUser);
        setIsLoading(false);
        resolve(newUser);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export default AuthContext;
