'use client';

import { useId, useRef, useState } from 'react';
import { JOB_SYSTEMS, TEAM_SIZES } from '@/lib/stack-map';
import f from './DemoForm.module.css';

type Errors = Partial<Record<'name' | 'email' | 'company' | 'form', string>>;

export default function DemoForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const openedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    const next: Errors = {};
    if (!data.name?.trim()) next.name = 'We need a name so we know who we are meeting.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email ?? '')) {
      next.email = 'We need a work email so we can send the invite.';
    }
    if (!data.company?.trim()) next.company = 'Tell us your company name so we can prepare.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
    } catch {
      setErrors({ form: 'That did not send. Email hello@avorria.com and we will pick it up from there.' });
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className={f.success} role="status">
        <h2 className={f.successHeading}>Booked in.</h2>
        <p className={f.successBody}>
          We will email you within one working day, from a person rather than an autoresponder.
          If it is urgent, call the number in the footer.
        </p>
      </div>
    );
  }

  return (
    <form className={f.form} onSubmit={onSubmit} noValidate>
      <div className={f.row}>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-name`}>Your name</label>
          <input
            className={f.input} id={`${id}-name`} name="name" type="text" autoComplete="name"
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? `${id}-name-e` : undefined}
          />
          {errors.name && <p className={f.error} id={`${id}-name-e`}>{errors.name}</p>}
        </div>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-email`}>Work email</label>
          <input
            className={f.input} id={`${id}-email`} name="email" type="email" autoComplete="email"
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={errors.email ? `${id}-email-e` : undefined}
          />
          {errors.email && <p className={f.error} id={`${id}-email-e`}>{errors.email}</p>}
        </div>
      </div>

      <div className={f.row}>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-company`}>Company</label>
          <input
            className={f.input} id={`${id}-company`} name="company" type="text" autoComplete="organization"
            aria-invalid={errors.company ? 'true' : undefined}
            aria-describedby={errors.company ? `${id}-company-e` : undefined}
          />
          {errors.company && <p className={f.error} id={`${id}-company-e`}>{errors.company}</p>}
        </div>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-role`}>Your role</label>
          <input className={f.input} id={`${id}-role`} name="role" type="text" autoComplete="organization-title" />
        </div>
      </div>

      <div className={f.row}>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-phone`}>
            Phone <span className={f.optional}>(optional)</span>
          </label>
          <input className={f.input} id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className={f.field}>
          <label className={f.label} htmlFor={`${id}-size`}>Roughly how many engineers?</label>
          <select className={f.select} id={`${id}-size`} name="team_size" defaultValue="6-20">
            {TEAM_SIZES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
      </div>

      <div className={f.field}>
        <label className={f.label} htmlFor={`${id}-system`}>What do you run today?</label>
        <select className={f.select} id={`${id}-system`} name="job_system" defaultValue="spreadsheets">
          {JOB_SYSTEMS.map((j) => <option key={j.value} value={j.value}>{j.label}</option>)}
        </select>
      </div>

      <div className={f.field}>
        <label className={f.label} htmlFor={`${id}-problem`}>What is the main thing that is not working?</label>
        <textarea className={f.textarea} id={`${id}-problem`} name="problem" rows={5} />
      </div>

      <div className={f.pot} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this empty</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {errors.form && <p className={f.error} role="alert">{errors.form}</p>}

      <div className={f.actions}>
        <button className="av-btn av-btn-primary" type="submit" disabled={sending}>
          {sending ? 'Sending' : 'Request a demo'}
        </button>
        <p className={f.note}>One reply from a person. No sequence afterwards.</p>
      </div>
    </form>
  );
}
