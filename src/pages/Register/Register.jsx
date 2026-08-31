import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuUser, LuMail, LuLock } from 'react-icons/lu';
import { AuthCard, FormInput, Checkbox } from '../../components/Common';
import Button from '../../components/Buttons/Button';
import useForm from '../../hooks/useForm';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useToast } from '../../context/ToastContext';
import { getPasswordStrength } from '../../utils/validators';
import { STORAGE_KEYS } from '../../utils/storage';
import { ROUTES } from '../../utils/routes';
import styles from './Register.module.css';

const FIELDS = ['fullName', 'email', 'password', 'confirmPassword', 'terms'];

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, null);

  const { values, errors, touched, handleChange, handleBlur, validateAll } = useForm(
    { fullName: '', email: '', password: '', confirmPassword: '', terms: false },
    FIELDS
  );

  const strength = getPasswordStrength(values.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);

    // Frontend-only simulation: no backend/auth is connected yet.
    // Replace this block with a real API call once auth is wired up.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setProfile({
      fullName: values.fullName,
      email: values.email,
      displayName: values.fullName.split(' ')[0] || 'Challenger',
    });

    setIsSubmitting(false);
    showToast('Account created! Welcome to CoachAI.', 'success');
    navigate(ROUTES.DASHBOARD);
  };

  return (
    <AuthCard
      eyebrow="Get started"
      title="Create your account"
      subtitle="Start practicing with real-time AI feedback in minutes."
      footer={
        <p>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className={styles.footerLink}>
            Log in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <FormInput
          label="Full name"
          name="fullName"
          type="text"
          icon={LuUser}
          placeholder="Jordan Lee"
          autoComplete="name"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.fullName}
          touched={touched.fullName}
          required
        />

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

        <div>
          <FormInput
            label="Password"
            name="password"
            type="password"
            icon={LuLock}
            placeholder="Create a password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.password}
            touched={touched.password}
            required
          />
          {values.password && (
            <div className={styles.strengthMeter} aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`${styles.strengthBar} ${
                    i < strength.score ? styles[`strengthLevel${strength.score}`] : ''
                  }`}
                />
              ))}
              <span className={styles.strengthLabel}>{strength.label}</span>
            </div>
          )}
        </div>

        <FormInput
          label="Confirm password"
          name="confirmPassword"
          type="password"
          icon={LuLock}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
          required
        />

        <Checkbox
          label="I agree to the Terms of Service and Privacy Policy"
          checked={values.terms}
          onChange={(val) => handleChange('terms', val)}
          error={touched.terms ? errors.terms : ''}
        />

        <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthCard>
  );
}
