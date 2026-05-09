import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

const initialState = {
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  loading: true,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, loading: true, error: null };
    case 'AUTH_SUCCESS':
      return { 
        ...state, 
        loading: false, 
        user: action.payload.user, 
        token: action.payload.token 
      };
    case 'AUTH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...initialState, loading: false };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Configure axios defaults
  if (state.token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
  }

  const register = async (userData) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const { data } = await axios.post('/api/auth/register', userData);
      dispatch({ type: 'AUTH_SUCCESS', payload: data });
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      toast.success('Registration successful!');
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR', payload: err.response?.data?.error || 'Registration failed' });
      toast.error(err.response?.data?.error || 'Registration failed');
    }
  };

  const login = async (credentials) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const { data } = await axios.post('/api/auth/login', credentials);
      dispatch({ type: 'AUTH_SUCCESS', payload: data });
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      toast.success('Welcome back!');
    } catch (err) {
      dispatch({ type: 'AUTH_ERROR', payload: err.response?.data?.error || 'Login failed' });
      toast.error(err.response?.data?.error || 'Login failed');
    }
  };

  const logout = async () => {
    try {
      await axios.get('/api/auth/logout');
      dispatch({ type: 'LOGOUT' });
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      toast.success('Logged out successfully');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const { data } = await axios.get('/api/auth/me');
        dispatch({ type: 'AUTH_SUCCESS', payload: { user: data.data, token } });
      } catch (err) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        dispatch({ type: 'AUTH_ERROR', payload: 'Session expired' });
      }
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
