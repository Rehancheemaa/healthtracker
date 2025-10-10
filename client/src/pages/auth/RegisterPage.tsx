import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './RegisterPage.module.css';

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      setErrors({});
    }
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await signup(formData.email, formData.password, formData.name);
      navigate('/dashboard');
    } catch (error: any) {
      setErrors(prev => ({
        ...prev,
        form: error.message || 'Failed to create an account. Please try again.'
      }));
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.name && 
                     formData.email && 
                     formData.password && 
                     formData.password === formData.confirmPassword &&
                     formData.password.length >= 8 &&
                     /[A-Z]/.test(formData.password) &&
                     /[a-z]/.test(formData.password) &&
                     /\d/.test(formData.password);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create an Account</h1>

        {errors.form && <div className={styles.error}>{errors.form}</div>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {['name', 'email', 'password', 'confirmPassword'].map((field) => (
            <div className={styles.inputGroup} key={field}>
              <input
                type={field.includes('password') ? 'password' : field === 'email' ? 'email' : 'text'}
                name={field}
                id={field}
                value={formData[field as keyof typeof formData]}
                onChange={handleChange}
                required
                placeholder=" "
                autoComplete={field === 'email' ? 'email' : field === 'password' ? 'new-password' : 'off'}
                className={`${styles.input} ${errors[field] ? styles.inputError : ''}`}
                aria-invalid={!!errors[field]}
                aria-describedby={`${field}-error`}
              />
              <label htmlFor={field} className={styles.label}>
                {field === 'confirmPassword'
                  ? 'Confirm Password'
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {errors[field] && (
                <p id={`${field}-error`} className={styles.errorMessage}>
                  {errors[field]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading || !isFormValid}
            className={`${styles.button} ${loading || !isFormValid ? styles.disabled : ''}`}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <div className={styles.signupLink}>
          Already have an account?{' '}
          <Link to="/login">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
