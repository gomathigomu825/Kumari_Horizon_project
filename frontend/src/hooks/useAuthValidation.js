import { useState, useCallback } from 'react';
import axios from 'axios';

const useAuthValidation = () => {
  const [errors, setErrors] = useState({});
  const [isValidating, setIsValidating] = useState(false);

  const validateEmail = (email) => {
    if (!email) return 'Email is required';
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!re.test(email)) return 'Invalid email format';
    return null;
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(password)) return 'Add at least one uppercase letter';
    if (!/[0-9]/.test(password)) return 'Add at least one number';
    if (!/[^A-Za-z0-9]/.test(password)) return 'Add at least one special character';
    return null;
  };

  const validateName = (name) => {
    if (!name) return 'Name is required';
    if (name.length < 2) return 'Name must be at least 2 characters';
    if (!/^[A-Za-z\s]+$/.test(name)) return 'Name can only contain letters and spaces';
    return null;
  };

  const validatePhone = (phone) => {
    if (!phone) return 'Phone number is required';
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) return 'Phone must be 10 digits';
    return null;
  };

  const checkEmailAvailability = useCallback(async (email) => {
    if (!email || validateEmail(email)) return;
    
    setIsValidating(true);
    try {
      // In a real scenario, call the API:
      // const { data } = await axios.get(`/api/auth/check-email?email=${email}`);
      // return data.available;
      
      // Mocking for now since backend endpoint doesn't exist
      await new Promise(resolve => setTimeout(resolve, 500));
      if (email === 'taken@example.com') {
        setErrors(prev => ({ ...prev, email: 'Email is already registered' }));
        return false;
      }
      return true;
    } catch (error) {
      console.error('Email check error:', error);
      return true;
    } finally {
      setIsValidating(false);
    }
  }, []);

  const clearError = (field) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

  return {
    errors,
    setErrors,
    validateEmail,
    validatePassword,
    validateName,
    validatePhone,
    checkEmailAvailability,
    isValidating,
    clearError
  };
};

export default useAuthValidation;
