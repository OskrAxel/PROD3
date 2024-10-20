import React, { createContext, useContext, useState } from "react";

// Crear el contexto
const AuthContext = createContext();

// Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true); // Cambia el estado de autenticación
  };

  const logoutSubmit = () => {
    setIsAuthenticated(false); // Cambia el estado de autenticación
    sessionStorage.removeItem("userSession"); // Opcional: eliminar la sesión
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logoutSubmit }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto
export const useAuth = () => {
  return useContext(AuthContext);
};
