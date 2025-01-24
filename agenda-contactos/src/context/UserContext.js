import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [refresh, setRefresh] = useState(false);

  const refreshUsers = () => {
    setRefresh(!refresh);
  };

  return (
    <UserContext.Provider value={{ users, setUsers, refresh, refreshUsers }}>
      {children}
    </UserContext.Provider>
  );
};