import {CheckCircle2, Mail, MapPin, Phone} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    'Contact – Zerapods',
    'Placeholder contact details and demonstration inquiry form for Zerapods.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          Contact · Placeholder Details
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Get in touch
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          All contact details below are placeholders for this static demo. The message form previews
          client-side submission only and sends nothing over the network.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0F172A]">
            <h2 className="font-display text-base font-semibold text-[#0B1120] dark:text-white">
              Placeholder contact info
            </h2>
            <dl className="mt-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#0B1120] dark:text-white">Email (placeholder)</dt>
                  <dd className="mt-0.5 text-slate-600 dark:text-slate-400">hello@example.com</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#0B1120] dark:text-white">Phone (placeholder)</dt>
                  <dd className="tabular-nums mt-0.5 text-slate-600 dark:text-slate-400">
                    +91 00000 00000
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-[#0B1120] dark:text-white">Address (placeholder)</dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-600 dark:text-slate-400">
                    00 Sample Business Street, Demo District, Bengaluru 560000, India
                  </dd>
                </div>
              </div>
            </dl>
          </div>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Support hours (placeholder): Monday – Friday, 10:00 AM to 6:00 PM IST.
          </p>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="rounded-2xl border border-blue-200 bg-blue-50 p-8 dark:border-blue-900/70 dark:bg-blue-950/40"
            >
              <CheckCircle2 className="h-7 w-7 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              <h2 className="font-display mt-3 text-xl font-semibold text-[#0B1120] dark:text-white">
                Demo message received locally
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                No email or backend request was dispatched. This confirmation only demonstrates the
                interactive form state.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-lg bg-[#0B1120] px-4 py-2 text-sm font-medium text-white hover:bg-[#2563EB] dark:bg-[#2563EB]"
              >
                Send another demo message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F172A]"
            >
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (demo)"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com (demo)"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a sample inquiry..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#0B1120] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Submit (Demo Only)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
