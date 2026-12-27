import { useRef, useState, type FormEvent } from 'react';
import { site } from '../../content/site';
import button from '../components/Button.module.css';
import styles from './Contact.module.css';

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'opened' | 'failed';

const fields: Field[] = ['name', 'email', 'message'];

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = 'Enter your name.';
  if (!values.email) errors.email = 'Enter your email address.';
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter an email address like name@example.com.';
  if (!values.message) errors.message = 'Write a message.';
  return errors;
}

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(form.current!);
    const read = (field: string) => String(data.get(field) ?? '').trim();
    const values = { name: read('name'), email: read('email'), message: read('message') };

    const found = validate(values);
    setErrors(found);
    setStatus('idle');
    const firstInvalid = fields.find((field) => found[field]);
    if (firstInvalid) {
      form.current!.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)!.focus();
      return;
    }

    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`Message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus('opened');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
      form.current?.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  }

  const describe = (field: Field) => ({
    id: field,
    name: field,
    required: true,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  const errorFor = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    );

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>Contact</h1>
        <p>Have a project in mind, or a question about something here? Send a message, or email me directly.</p>
        <a className={styles.email} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className={styles.social} aria-label="Social profiles">
          {site.social.map((link) => (
            <li key={link.label}>
              <a href={link.url}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>

      <form ref={form} className={styles.form} onSubmit={submit} noValidate>
        <div>
          <label htmlFor="name">Name</label>
          <input type="text" autoComplete="name" {...describe('name')} />
          {errorFor('name')}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" autoComplete="email" {...describe('email')} />
          {errorFor('email')}
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea rows={6} {...describe('message')} />
          {errorFor('message')}
        </div>
        <button type="submit" className={button.button} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <div role="status" className={styles.status}>
          {status === 'sent' && <p>Message sent. Thank you, I’ll reply by email.</p>}
          {status === 'opened' && (
            <p>
              Your mail app should open with the message ready to send. If it doesn’t, write to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
          {status === 'failed' && (
            <p className={styles.error}>
              The message wasn’t sent. Your text is still here, so try again, or write to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
