import React, { useState, type FormEvent } from 'react';
import { COOKIE_WHOLE_IMG } from '../data/cookieData';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="kr kr-sec nl">
      <img
        className="nl-c"
        src={COOKIE_WHOLE_IMG}
        alt=""
        draggable={false}
      />

      <div className="kr-wrap">
        <div className="nl-in">
          <h2 className="kr-h2">First dibs on small-batch drops</h2>
          <p className="kr-lead">
            One note every Friday morning before we fire the 190°C deck for
            limited seasonal tins and midnight chocolate pulls.
          </p>

          {submitted ? (
            <p className="nl-ok" role="status">
              You're on the tin drop list. Watch your inbox Friday morning.
            </p>
          ) : (
            <>
              <form className="nl-f" onSubmit={handleSubmit} noValidate>
                <label className="nl-sr" htmlFor="nl-cookie-email">
                  Email address
                </label>
                <input
                  id="nl-cookie-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
                <button type="submit">Join Drop List</button>
              </form>
              {error && (
                <p className="nl-err" role="alert">
                  {error}
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
