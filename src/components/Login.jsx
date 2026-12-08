import { useState } from 'react';
import { postApiJson } from '../api';
import { EyeIcon, FieldIcon } from './Signup';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    remember_me: false,
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState(null);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setFormMessage(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage(null);

    try {
      const result = await postApiJson('/api/login', formData);
      setFormMessage({
        type: 'success',
        text: `Welcome back, ${result.full_name}. You are signed in.`,
      });
      setFormData((current) => ({ ...current, password: '' }));
    } catch (error) {
      setFormMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Unable to sign in.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="signup-page login-page">
      <section className="signup-brand-panel login-brand-panel" aria-label="Welcome back">
        <div className="signup-brand-copy login-brand-copy">
          <h2>Welcome Back</h2>
          <p>Log in to manage your vendor profile, view your network, and connect with India&apos;s top architects.</p>
          <div className="signup-stats">
            <div>
              <strong>2,500+</strong>
              <span>VENDORS</span>
            </div>
            <div>
              <strong>50+</strong>
              <span>CITIES</span>
            </div>
          </div>
        </div>
      </section>

      <section className="signup-form-panel login-form-panel">
        <div className="login-form-shell">
          <a className="signup-back-link" href="/">
            <span aria-hidden="true">←</span> Back
          </a>
          <h1 className="signup-title login-title">Login</h1>
          <p className="signup-subtitle login-subtitle">Welcome back! Please enter your details.</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="signup-field">
              <span className="signup-label">
                Email / Mobile Number <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control">
                <FieldIcon name="email" />
                <input
                  autoComplete="username"
                  maxLength="254"
                  name="identifier"
                  onChange={updateField}
                  placeholder="Enter email or mobile number"
                  required
                  value={formData.identifier}
                />
              </span>
            </label>

            <label className="signup-field">
              <span className="signup-label">
                Password <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control login-password-control">
                <FieldIcon name="lock" />
                <input
                  autoComplete="current-password"
                  maxLength="128"
                  name="password"
                  onChange={updateField}
                  placeholder="Enter your password"
                  required
                  type={isPasswordVisible ? 'text' : 'password'}
                  value={formData.password}
                />
                <button
                  aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
                  className="signup-password-toggle"
                  onClick={() => setIsPasswordVisible((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon visible={isPasswordVisible} />
                </button>
              </span>
            </label>

            <div className="login-options">
              <label className="login-remember">
                <input
                  checked={formData.remember_me}
                  name="remember_me"
                  onChange={updateField}
                  type="checkbox"
                />
                <span>Remember me</span>
              </label>
              <button
                className="login-forgot"
                onClick={() =>
                  setFormMessage({
                    type: 'info',
                    text: 'Password reset is not available yet. Please contact the administrator.',
                  })
                }
                type="button"
              >
                Forgot password?
              </button>
            </div>

            {formMessage && (
              <p className={`signup-message signup-message--${formMessage.type}`} role="status">
                {formMessage.text}
              </p>
            )}

            <button className="signup-submit login-submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing in…' : 'Login'}
            </button>
          </form>

          <p className="signup-signin login-signup">
            Don&apos;t have an account? <a href="/sign-up">Create Account</a>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
