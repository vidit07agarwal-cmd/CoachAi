import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuMail, LuLock } from 'react-icons/lu';
import { AuthCard, FormInput, Checkbox } from '../../components/Common';
import Button from '../../components/Buttons/Button';
import Modal from '../../components/Modal';
import useForm from '../../hooks/useForm';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/validators';
import { STORAGE_KEYS } from '../../utils/storage';
import { ROUTES } from '../../utils/routes';
import styles from './Login.module.css';

const FIELDS = ['email', 'password'];

export default function Login() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, null);

  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(resetEmail)) {
      setResetError('Enter a valid email address.');
      return;
    }
    setResetError('');
    setResetSent(true);
  };

  const closeForgotModal = () => {
    setIsForgotOpen(false);
    setResetSent(false);
    setResetEmail('');
    setResetError('');
  };

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
    { email: '', password: '' },
    FIELDS
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);

    // Frontend-only simulation: no backend/auth is connected yet.
    // Replace this block with a real API call once auth is wired up.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setProfile((prev) => ({
      ...(prev || {}),
      email: values.email,
      displayName: prev?.displayName || 'Challenger',
    }));

    setIsSubmitting(false);
    showToast('Welcome back! Logged in successfully.', 'success');
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Log in to CoachAI"
      subtitle="Pick up your practice sessions right where you left off."
      footer={
        <p>
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} className={styles.footerLink}>
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <FormInput
          label="Email"
          name="email"
          type="email"
          icon={LuMail}
          placeholder="you@example.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          touched={touched.email}
          required
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          icon={LuLock}
          placeholder="Enter your password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          touched={touched.password}
          required
        />

        <div className={styles.row}>
          <Checkbox label="Remember me" checked={rememberMe} onChange={setRememberMe} />
          <button
            type="button"
            className={styles.forgotLink}
            onClick={() => setIsForgotOpen(true)}
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>

      <Modal isOpen={isForgotOpen} onClose={closeForgotModal} title="Reset your password">
        {resetSent ? (
          <div className={styles.resetSuccess}>
            <p>
              If an account exists for <strong>{resetEmail}</strong>, you'll receive a password
              reset link shortly.
            </p>
            <Button variant="secondary" size="md" fullWidth onClick={closeForgotModal}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleForgotSubmit} noValidate className={styles.resetForm}>
            <p className={styles.resetText}>
              Enter the email associated with your account and we'll send you a reset link.
            </p>
            <FormInput
              label="Email"
              name="resetEmail"
              type="email"
              icon={LuMail}
              placeholder="you@example.com"
              autoComplete="email"
              value={resetEmail}
              onChange={(_, val) => setResetEmail(val)}
              onBlur={() => {}}
              error={resetError}
              touched={Boolean(resetError)}
              required
            />
            <Button type="submit" variant="primary" size="md" fullWidth>
              Send reset link
            </Button>
          </form>
        )}
      </Modal>
    </AuthCard>
  );
}
