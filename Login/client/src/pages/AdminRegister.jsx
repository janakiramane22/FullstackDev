import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';

export default function AdminRegister() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const passwordsEntered = formData.password.length > 0 && formData.confirmPassword.length > 0;
  const passwordsMatch = formData.password === formData.confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { firstName, lastName, phoneNumber, email, password, confirmPassword } = formData;

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phoneNumber.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Create password and confirm password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phoneNumber: phoneNumber.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Admin Registration"
      subtitle="Create a new administrator account"
    >
      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="reg-first-name">First Name</label>
            <input
              id="reg-first-name"
              name="firstName"
              type="text"
              className="form-control"
              value={formData.firstName}
              onChange={handleChange}
              placeholder=""
              autoComplete="given-name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-last-name">Last Name</label>
            <input
              id="reg-last-name"
              name="lastName"
              type="text"
              className="form-control"
              value={formData.lastName}
              onChange={handleChange}
              placeholder=""
              autoComplete="family-name"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reg-phone">Phone Number</label>
          <input
            id="reg-phone"
            name="phoneNumber"
            type="tel"
            className="form-control"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="+ 91-1234567890"
            autoComplete="tel"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            name="email"
            type="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@company.com"
            autoComplete="email"
            required
          />
        </div>

        <PasswordInput
          id="reg-password"
          name="password"
          label="Create Password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 6 characters"
          autoComplete="new-password"
          minLength={6}
          required
        />

        <div>
          <PasswordInput
            id="reg-confirm-password"
            name="confirmPassword"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            minLength={6}
            required
          />
          {passwordsEntered && (
            <p className={`field-hint ${passwordsMatch ? 'ok' : 'error'}`}>
              {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
            </p>
          )}
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="auth-footer">
        Already have an admin account? <Link to="/login">Login here</Link>
      </p>
    </AuthLayout>
  );
}
