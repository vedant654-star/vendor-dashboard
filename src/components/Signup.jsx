import { useState } from 'react';
import './Signup.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

const citiesByState = {
  Delhi: ['New Delhi'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara'],
  Karnataka: ['Bengaluru', 'Mysuru'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  'Tamil Nadu': ['Chennai', 'Coimbatore'],
  Telangana: ['Hyderabad'],
  'West Bengal': ['Kolkata'],
};

const signupRoles = ['Vendor/Supplier', 'Architect/Designer', 'User'];

const FieldIcon = ({ name }) => {
  const commonProps = {
    'aria-hidden': true,
    fill: 'none',
    height: 15,
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeWidth: 1.6,
    viewBox: '0 0 24 24',
    width: 15,
  };

  if (name === 'person') {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.5-3.3 2.8-5 7-5s6.5 1.7 7 5" />
      </svg>
    );
  }

  if (name === 'location') {
    return (
      <svg {...commonProps}>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </svg>
    );
  }

  if (name === 'phone') {
    return (
      <svg {...commonProps}>
        <path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6a3 3 0 0 1 2-3Z" />
      </svg>
    );
  }

  if (name === 'email') {
    return (
      <svg {...commonProps}>
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14v3" />
    </svg>
  );
};

const ChevronIcon = () => (
  <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 24 24" width="14">
    <path d="m7 10 5 5 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
  </svg>
);

const EyeIcon = ({ visible }) => (
  <svg aria-hidden="true" fill="none" height="15" viewBox="0 0 24 24" width="15">
    <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    {visible && <path d="m4 4 16 16" stroke="currentColor" strokeWidth="1.6" />}
  </svg>
);

const Signup = () => {
  const [formData, setFormData] = useState({
    account_type: signupRoles[0],
    full_name: '',
    state: '',
    city: '',
    mobile_no: '',
    email: '',
    password: '',
    accept_terms: false,
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState(null);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'state' ? { city: '' } : {}),
    }));
    setFormMessage(null);
  };

  const updateMobileNumber = (event) => {
    const mobileNo = event.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData((current) => ({ ...current, mobile_no: mobileNo }));
    setFormMessage(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const responseText = await response.text();
      let responseData = {};

      if (responseText) {
        try {
          responseData = JSON.parse(responseText);
        } catch {
          if (response.status >= 500) {
            throw new Error(
              'Signup service is unavailable. Start FastAPI and ensure MySQL is configured and running.',
            );
          }
          throw new Error('Signup service returned an invalid response. Please try again later.');
        }
      } else if (response.ok) {
        throw new Error('Signup service returned an empty response. Please try again later.');
      }

      if (!response.ok) {
        if ([502, 503, 504].includes(response.status)) {
          throw new Error(
            'Signup service is unavailable. Start FastAPI and ensure MySQL is configured and running.',
          );
        }
        const detail = responseData.detail;
        const message = Array.isArray(detail)
          ? detail.map((issue) => issue.msg).join(' ')
          : detail || 'Unable to create your account.';
        throw new Error(message);
      }

      setFormMessage({
        type: 'success',
        text: 'Account created successfully. You can now sign in.',
      });
      setFormData((current) => ({ ...current, password: '' }));
    } catch (error) {
      setFormMessage({
        type: 'error',
        text:
          error instanceof TypeError
            ? 'Cannot reach the signup service. Start FastAPI and ensure MySQL is configured and running.'
            : error instanceof Error
              ? error.message
              : 'Unable to create your account.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="signup-page">
      <section className="signup-brand-panel" aria-label="Top Interiors India">
        <div className="signup-brand-copy">
          <h2>Top Interiors India</h2>
          <p>Join India&apos;s largest network of verified vendors and connect with top architects.</p>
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

      <section className="signup-form-panel">
        <div className="signup-form-shell">
          <a className="signup-back-link" href="/">
            <span aria-hidden="true">←</span> Back
          </a>
          <h1 className="signup-title">Create Account</h1>
          <p className="signup-subtitle">Please fill in all details to get started.</p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label className="signup-field">
              <span className="signup-label">
                Sign-up as <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control signup-select-control">
                <FieldIcon name="person" />
                <select
                  autoComplete="organization-title"
                  name="account_type"
                  onChange={updateField}
                  required
                  value={formData.account_type}
                >
                  {signupRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <ChevronIcon />
              </span>
            </label>

            <label className="signup-field">
              <span className="signup-label">
                Name <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control">
                <FieldIcon name="person" />
                <input
                  autoComplete="name"
                  maxLength="120"
                  name="full_name"
                  onChange={updateField}
                  placeholder="Enter full name"
                  required
                  value={formData.full_name}
                />
              </span>
            </label>

            <div className="signup-location-row">
              <label className="signup-field">
                <span className="signup-label">
                  State <span aria-hidden="true">*</span>
                </span>
                <span className="signup-control signup-select-control">
                  <FieldIcon name="location" />
                  <select
                    autoComplete="address-level1"
                    name="state"
                    onChange={updateField}
                    required
                    value={formData.state}
                  >
                    <option disabled value="">
                      Select State
                    </option>
                    {Object.keys(citiesByState).map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon />
                </span>
              </label>

              <label className="signup-field">
                <span className="signup-label">
                  City <span aria-hidden="true">*</span>
                </span>
                <span className="signup-control signup-select-control">
                  <FieldIcon name="location" />
                  <select
                    autoComplete="address-level2"
                    disabled={!formData.state}
                    name="city"
                    onChange={updateField}
                    required
                    value={formData.city}
                  >
                    <option disabled value="">
                      {formData.state ? 'Select City' : 'Select State First'}
                    </option>
                    {(citiesByState[formData.state] || []).map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  <ChevronIcon />
                </span>
              </label>
            </div>

            <label className="signup-field">
              <span className="signup-label">
                Mobile No <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control">
                <FieldIcon name="phone" />
                <input
                  autoComplete="tel-national"
                  inputMode="numeric"
                  maxLength="10"
                  name="mobile_no"
                  onChange={updateMobileNumber}
                  pattern="[0-9]{10}"
                  placeholder="1234567890"
                  required
                  value={formData.mobile_no}
                />
              </span>
            </label>

            <label className="signup-field">
              <span className="signup-label">
                Email ID <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control">
                <FieldIcon name="email" />
                <input
                  autoComplete="email"
                  maxLength="254"
                  name="email"
                  onChange={updateField}
                  placeholder="admin@gmail.com"
                  required
                  type="email"
                  value={formData.email}
                />
              </span>
            </label>

            <label className="signup-field">
              <span className="signup-label">
                Password <span aria-hidden="true">*</span>
              </span>
              <span className="signup-control signup-password-control">
                <FieldIcon name="lock" />
                <input
                  autoComplete="new-password"
                  maxLength="128"
                  minLength="8"
                  name="password"
                  onChange={updateField}
                  placeholder="Min. 8 characters"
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

            <label className="signup-terms">
              <input
                checked={formData.accept_terms}
                name="accept_terms"
                onChange={updateField}
                required
                type="checkbox"
              />
              <span>
                I agree to the <a href="/terms">Terms &amp; Conditions</a> and{' '}
                <a href="/privacy">Privacy Policy</a>
              </span>
            </label>

            {formMessage && (
              <p className={`signup-message signup-message--${formMessage.type}`} role="status">
                {formMessage.text}
              </p>
            )}

            <button className="signup-submit" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>

          <p className="signup-signin">
            Already have an account? <a href="/login">Sign In</a>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Signup;
