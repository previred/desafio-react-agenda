/**
 * Hook to access UsersContext value
 * Ensures the hook is used within a provider
 * @module application/hooks/useUsersContext
 */
import { useContext } from 'react';

import { UsersContext, UsersContextValue } from '../context/UsersContext';

export const useUsersContext = (): UsersContextValue => {
  const contextUser = useContext(UsersContext);
  if (!contextUser) throw new Error('useUsersContext must be used within a UsersProvider');
  return contextUser;
};

export default useUsersContext;
