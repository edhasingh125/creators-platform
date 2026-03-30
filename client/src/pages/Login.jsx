import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  // Form field state
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // UI states
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const navigate = useNavigate();

  // Handlers will go here

  return (
    <div style={containerStyle}>
      {/* Form UI will go here */}
    </div>
  );
};

const handleChange = (e) => {
  const { name, value } = e.target;
  
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));

  // Clear error for this field
  if (errors[name]) {
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
  }
  
  // Clear API error when user starts typing
  if (apiError) {
    setApiError('');
  }
};

const validateForm = () => {
  const newErrors = {};

  // Email validation
  if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = 'Please enter a valid email';
  }

  // Password validation
  if (!formData.password) {
    newErrors.password = 'Password is required';
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async (e) => {
  e.preventDefault();
  
  // Clear previous error
  setApiError('');

  // Validate form
  if (!validateForm()) {
    return;
  }

  setIsLoading(true);

  try {
    // Send login request
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Login successful
      
      // 1. Store token in localStorage
      localStorage.setItem('token', data.token);
      
      // 2. Store user data (optional, for display purposes)
      localStorage.setItem('user', JSON.stringify(data.user));

      // 3. Clear form
      setFormData({ email: '', password: '' });

      // 4. Redirect to dashboard
      navigate('/dashboard');

    } else {
      // Login failed
      setApiError(data.message || 'Login failed. Please try again.');
    }

  } catch (error) {
    console.error('Login error:', error);
    setApiError('Unable to connect to server. Please try again.');
  } finally {
    setIsLoading(false);
  }
};

// Add this function in your Login.jsx or create a utility file

const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    // Decode the payload (middle part of JWT)
    const payload = JSON.parse(atob(token.split('.')[1]));
    
    // Check if token has expired
    const currentTime = Date.now() / 1000; // Convert to seconds
    return payload.exp < currentTime;
    
  } catch (error) {
    // If decoding fails, consider token invalid
    return true;
  }
};

// Usage example:
const token = localStorage.getItem('token');
if (isTokenExpired(token)) {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  // Redirect to login
}


const containerStyle = {
  minHeight: '80vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '2rem',
};

const formContainerStyle = {
  maxWidth: '400px',
  width: '100%',
  padding: '2rem',
  backgroundColor: 'white',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '0.5rem',
  color: '#333',
};

const subtitleStyle = {
  textAlign: 'center',
  color: '#666',
  marginBottom: '2rem',
};

const placeholderStyle = {
  backgroundColor: '#f8f9fa',
  padding: '1.5rem',
  borderRadius: '5px',
  marginBottom: '1rem',
};

const listStyle = {
  paddingLeft: '1.5rem',
  marginTop: '1rem',
};

const linkTextStyle = {
  textAlign: 'center',
  marginTop: '1rem',
};

const linkStyle = {
  color: '#007bff',
  textDecoration: 'none',
  fontWeight: 'bold',
};

export default Login;