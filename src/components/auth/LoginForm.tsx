import React, { useState, useEffect } from 'react';
import { useSignInEmailPassword, useSignUpEmailPassword, useAuthenticationStatus } from '@nhost/react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const LoginForm: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { signInEmailPassword, isLoading: signInLoading, error: signInError } = useSignInEmailPassword();
  const { signUpEmailPassword, isLoading: signUpLoading, error: signUpError } = useSignUpEmailPassword();
  const { isAuthenticated, isLoading: authLoading } = useAuthenticationStatus();

  const isLoading = signInLoading || signUpLoading || authLoading;
  const error = signInError || signUpError;

  // Debug: Log authentication status changes
  useEffect(() => {
    console.log('Authentication status:', { isAuthenticated, authLoading });
  }, [isAuthenticated, authLoading]);

  // Debug: Log errors
  useEffect(() => {
    if (error) {
      console.error('Auth error:', error);
      
      // Handle specific error cases
      if (error.message?.includes('email-already-in-use') || error.status === 409) {
        console.log('Email already exists, switching to sign in');
        setIsSignUp(false);
      }
    }
  }, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submitted:', { isSignUp, email, hasPassword: !!password });
    
    try {
      if (isSignUp) {
        console.log('Attempting sign up...');
        const result = await signUpEmailPassword(email, password);
        console.log('Sign up result:', result);
        
        // Handle the 409 conflict case
        if (result?.error?.status === 409) {
          console.log('Email exists, switching to sign in mode');
          setIsSignUp(false);
          return;
        }
        
      } else {
        console.log('Attempting sign in...');
        const result = await signInEmailPassword(email, password);
        console.log('Sign in result:', result);
      }
    } catch (err) {
      console.error('Auth operation failed:', err);
    }
  };

  // Redirect if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      console.log('User is authenticated, redirecting...');
      // Add your redirect logic here
      // Example: navigate('/dashboard');
    }
  }, [isAuthenticated]);

  const getErrorMessage = () => {
    if (!error) return null;
    
    if (error.status === 409) {
      return "Email already exists. Please sign in instead.";
    }
    
    if (error.message?.includes('invalid-email-password')) {
      return "Invalid email or password. Please try again.";
    }
    
    if (error.message?.includes('email-not-verified')) {
      return "Please verify your email before signing in.";
    }
    
    return error.message || "An error occurred. Please try again.";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {isSignUp ? 'Create your account' : 'Sign in to your account'}
          </h2>
          {/* Debug info - remove in production */}
          <div className="mt-2 text-xs text-gray-500 text-center">
            Auth Status: {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
            {authLoading && ' (Loading...)'}
          </div>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                required
                minLength={6} // Add password validation
                className="appearance-none rounded-none relative block w-full px-3 py-2 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                ) : (
                  <EyeIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded">
              {getErrorMessage()}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={isLoading || !email || !password}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Loading...' : (isSignUp ? 'Sign up' : 'Sign in')}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-blue-600 hover:text-blue-500 text-sm"
              onClick={() => {
                setIsSignUp(!isSignUp);
                // Clear any previous errors when switching modes
                if (error) {
                  console.log('Cleared error when switching modes');
                }
              }}
            >
              {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;