import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react';
import { ArrowUpRight, Check, LoaderCircle } from 'lucide-react';
import { profile } from '../data/profile';
import { validateContact, type ContactErrors, type ContactInput } from '../lib/contact';
import { Magnetic } from './ui';

type Status = 'idle' | 'sending' | 'sent' | 'fallback';
const empty: ContactInput = { name: '', email: '', message: '' };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Project enquiry from ${values.name.trim()}`)}&body=${encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)}`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validateContact(values);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, company: new FormData(form).get('company') }),
        signal: AbortSignal.timeout(12000),
      });
      const data = res.ok ? await res.json() : null;
      if (!data?.ok) throw new Error('Not delivered');
      setStatus('sent');
      setValues(empty);
    } catch {
      setStatus('fallback');
    }
  }

  const field = (name: keyof ContactInput, label: string, props: InputHTMLAttributes<HTMLInputElement>) => {
    const shared = {
      id: `f-${name}`,
      name,
      className: 'field',
      value: values[name],
      required: true,
      maxLength: props.maxLength,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `e-${name}` : undefined,
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value } = e.target;
        setValues((v) => ({ ...v, [name]: value }));
        setErrors((x) => ({ ...x, [name]: undefined }));
        if (status !== 'sending') setStatus('idle');
      },
    };
    return (
      <div>
        <label htmlFor={shared.id} className="label">{label}</label>
        {name === 'message' ? <textarea {...shared} rows={4} /> : <input {...shared} type={props.type} autoComplete={props.autoComplete} />}
        {errors[name] && <p id={`e-${name}`} className="mt-2 text-sm font-bold text-[#8c1d12]">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        {field('name', 'Your name', { type: 'text', autoComplete: 'name', maxLength: 100 })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 160 })}
      </div>
      {field('message', 'What are you building?', { maxLength: 4000 })}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <Magnetic strength={0.2}>
        <button type="submit" disabled={status === 'sending'} className="btn btn-dark label !min-h-16 !px-10 disabled:opacity-70">
          {status === 'sending'
            ? <>Sending <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /></>
            : <>Send message <ArrowUpRight aria-hidden="true" className="size-4" /></>}
        </button>
      </Magnetic>
      <div role="status" className="min-h-6 font-semibold">
        {status === 'sent' && <p className="flex items-center gap-2"><Check aria-hidden="true" className="size-5" />Message sent. Thank you, I’ll reply by email.</p>}
        {status === 'fallback' && <p>The form couldn’t deliver your message. <a href={mailto} className="underline underline-offset-4">Send it from your email app</a> instead; your text is already filled in.</p>}
      </div>
    </form>
  );
}
