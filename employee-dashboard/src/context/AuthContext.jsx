import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [userToken, setUserToken] = useState(localStorage.getItem('token'));

  // Simple login function
  const loginUser = (email) => {
    const fakeToken = "user_token_" + email;
    localStorage.setItem('token', fakeToken);
    setUserToken(fakeToken);
  };

  // Simple logout function
  const logoutUser = () => {
    localStorage.removeItem('token');
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}