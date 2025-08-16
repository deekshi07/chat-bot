import { useAuthenticationStatus, useUserData, useSignOut } from '@nhost/react';

export const useAuth = () => {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();
  const userData = useUserData();
  const { signOut } = useSignOut();

  return {
    isAuthenticated,
    isLoading,
    user: userData,
    signOut,
  };
};