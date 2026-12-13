import {CheckCircle2, Mail} from 'lucide-react';
import {useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {SITE_CONFIG} from '../config/site';
import {useSEO} from '../hooks/useSEO';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useSEO({
    title: 'Contact Us | FUNORA',
    description:
      'Get in touch with the FUNORA team to share game feedback, report a bug, or ask general questions.',
    path: '/contact',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Contact Us'}]} />

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
          Contact Us
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Have a suggestion for a new mini-game, found a layout issue, or want to reach out? Send us a message below.
        </p>

        <div className="mt-5 flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <Mail className="w-4 h-4 text-[#7657F6]" />
          <span>
            Direct email placeholder:{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#7657F6] dark:text-[#A18CFF] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </span>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-[#20C9A6]/50 bg-[#20C9A6]/12 p-6 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#0E9378] dark:text-[#20C9A6] mx-auto mb-2" />
            <h2 className="text-lg font-bold text-[#202033] dark:text-white">
              Message Prepared
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Thank you, {name}. Because FUNORA is a static frontend site without a backend mail server, you can also send your note directly via{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(`[FUNORA ${topic}] from ${name}`)}&body=${encodeURIComponent(message)}`}
                className="font-semibold text-[#7657F6] dark:text-[#A18CFF] underline"
              >
                your email client
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="mt-4 rounded-xl bg-[#7657F6] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              Send Another Note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#202033] dark:text-slate-200 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] px-3.5 py-2.5 text-sm text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#202033] dark:text-slate-200 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] px-3.5 py-2.5 text-sm text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-sm font-medium text-[#202033] dark:text-slate-200 mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] px-3.5 py-2.5 text-sm text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
              >
                <option value="Feedback">Game Feedback</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Game Request">Suggest a New Game</option>
                <option value="General">General Inquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#202033] dark:text-slate-200 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] px-3.5 py-2.5 text-sm text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Submit Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
