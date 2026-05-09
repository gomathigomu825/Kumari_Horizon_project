import { useState, useEffect } from 'react';

const usePasswordStrength = (password) => {
  const [strength, setStrength] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [color, setColor] = useState('bg-slate-200');

  useEffect(() => {
    let score = 0;
    if (!password) {
      setStrength(0);
      setFeedback('');
      setColor('bg-slate-200');
      return;
    }

    // Length check
    if (password.length >= 8) score += 1;
    
    // Uppercase check
    if (/[A-Z]/.test(password)) score += 1;
    
    // Lowercase check
    if (/[a-z]/.test(password)) score += 1;
    
    // Number check
    if (/[0-9]/.test(password)) score += 1;
    
    // Special char check
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    setStrength(score);

    switch (score) {
      case 0:
      case 1:
        setFeedback('Weak: Add numbers & symbols');
        setColor('bg-red-500');
        break;
      case 2:
      case 3:
        setFeedback('Medium: Getting better');
        setColor('bg-yellow-500');
        break;
      case 4:
      case 5:
        setFeedback('Strong: Great password!');
        setColor('bg-green-500');
        break;
      default:
        setFeedback('');
        setColor('bg-slate-200');
    }
  }, [password]);

  return { strength, feedback, color };
};

export default usePasswordStrength;
