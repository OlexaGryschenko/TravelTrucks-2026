'use client';

import { useState, FormEvent } from 'react';
import { useParams } from 'next/navigation';
import { BsExclamationCircle } from 'react-icons/bs';
import toast from 'react-hot-toast';
import { createBookingRequest } from '@/services/api';
import Button from '@/components/common/Button/Button';
import css from './BookingForm.module.css';

interface BookingFormProps {
  camperName: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

const NAME_REGEX = /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s'-]{2,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BookingForm({ camperName }: BookingFormProps) {
  const { camperId } = useParams<{ camperId: string }>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim() || !NAME_REGEX.test(name.trim())) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter your email.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await createBookingRequest(camperId, {
        name: name.trim(),
        email: email.trim(),
      });
      toast.success(`Camper ${camperName} successfully booked!`);
      setName('');
      setEmail('');
    } catch {
      toast.error('Failed to send booking request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={css.formCard}>
      <h3 className={css.title}>Book your campervan now</h3>
      <p className={css.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form onSubmit={handleSubmit} noValidate className={css.form}>
        <div className={css.fieldGroup}>
          <div className={`${css.inputWrapper} ${errors.name ? css.hasError : ''}`}>
            {errors.name && <span className={css.floatingLabel}>Name*</span>}
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className={`${css.input} ${errors.name ? css.inputError : ''}`}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <BsExclamationCircle size={20} className={css.errorIcon} aria-hidden="true" />
            )}
          </div>
          {errors.name && <p className={css.errorText}>{errors.name}</p>}
        </div>

        <div className={css.fieldGroup}>
          <div className={`${css.inputWrapper} ${errors.email ? css.hasError : ''}`}>
            {errors.email && <span className={css.floatingLabel}>Email*</span>}
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className={`${css.input} ${errors.email ? css.inputError : ''}`}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <BsExclamationCircle size={20} className={css.errorIcon} aria-hidden="true" />
            )}
          </div>
          {errors.email && <p className={css.errorText}>{errors.email}</p>}
        </div>

        <Button type="submit" disabled={isSubmitting} className={css.submitBtn}>
          {isSubmitting ? 'Sending...' : 'Send'}
        </Button>
      </form>
    </div>
  );
}