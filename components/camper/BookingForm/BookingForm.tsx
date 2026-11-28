'use client';

import { useState, type SubmitEvent } from 'react';
import css from './BookingForm.module.css';

interface BookingFormProps {
  camperName: string;
}

export default function BookingForm({ camperName }: BookingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    setSubmittedName(trimmedName);
    setName('');
    setEmail('');
  };

  return (
    <div className={css.card}>
      <h2 className={css.title}>Book your campervan now</h2>
      <p className={css.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={css.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          aria-label="Name"
          placeholder="Name*"
          required
          className={css.input}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (submittedName) setSubmittedName(null);
          }}
        />

        <input
          type="email"
          name="email"
          aria-label="Email"
          placeholder="Email*"
          required
          className={css.input}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (submittedName) setSubmittedName(null);
          }}
        />

        <button type="submit" className={css.submitBtn}>
          Send
        </button>

        {submittedName && (
          <p className={css.successMessage} role="status">
            Thank you, {submittedName}! Your booking request for {camperName}{' '}
            has been sent.
          </p>
        )}
      </form>
    </div>
  );
}