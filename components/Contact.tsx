'use client';
import { useId } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { contactSchema, type ContactFields } from '@/lib/contact';
import { useMagnetic } from '@/hooks/useMagnetic';

export default function Contact() {
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<ContactFields>({ resolver: zodResolver(contactSchema), defaultValues: { name: '', email: '', message: '', website: '' } });
  const submit = useMagnetic<HTMLButtonElement>();
  const id = useId();

  async function send(values: ContactFields) {
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const payload = await response.json();
      if (!response.ok || payload.sent !== true) {
        setError('root', { message: payload.error || 'The brief could not be sent.' });
        return;
      }
      reset(undefined, { keepIsSubmitted: true });
    } catch {
      setError('root', { message: 'Could not reach the contact service. Please try again.' });
    }
  }

  return <section id="contact" className="section contact" onPointerMove={event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--glow-x', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--glow-y', `${event.clientY - box.top}px`);
  }}>
    <div className="wrap contact-grid">
      <div className="contact-lead"><h2>Start a <em>project</em></h2><p>Working on a campaign, a brand update, or a short-form video? Share your audience, what you need to make, and when it should go live.</p></div>
      <form onSubmit={handleSubmit(send)} noValidate>
        {(['name', 'email', 'message'] as const).map(field => {
          const props = { ...register(field), id: `${id}-${field}`, placeholder: ' ', 'aria-invalid': !!errors[field],
            'aria-describedby': errors[field] ? `${id}-${field}-error` : undefined, required: true };
          return <div key={field} className="field">
            {field === 'message' ? <textarea {...props} rows={4} maxLength={3000} /> : <input {...props} type={field === 'email' ? 'email' : 'text'} autoComplete={field} />}
            <label htmlFor={props.id}>{field === 'name' ? 'Your name' : field === 'email' ? 'Email address' : 'Project brief'}</label>
            {errors[field] && <p id={`${id}-${field}-error`} role="alert">{errors[field]?.message}</p>}
          </div>;
        })}
        <div hidden><label htmlFor={`${id}-website`}>Website</label><input {...register('website')} id={`${id}-website`} tabIndex={-1} autoComplete="off" /></div>
        <button ref={submit} type="submit" className="action action-main mono" disabled={isSubmitting}>{isSubmitting ? 'Sending inquiry…' : 'Send project inquiry'} <span aria-hidden="true">↗</span></button>
        {errors.root && <p role="alert" className="form-status">{errors.root.message}</p>}
        {isSubmitSuccessful && <p role="status" className="form-status">Your project inquiry was sent.</p>}
      </form>
    </div>
  </section>;
}
