import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import Modal from '../ui/Modal';
import FormField from '../ui/FormField';

/** Simulated "contact seller": validates a message and shows a confirmation. Nothing is sent anywhere. */
export default function ContactSellerModal({ open, onClose, listing }) {
  const isRent = listing.listingType === 'rent';
  const defaultMsg = `Hi ${listing.seller.name.split(' ')[0]}, I'm interested in "${listing.title}". Is it still available?`;
  const [message, setMessage] = useState(defaultMsg);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const close = () => {
    onClose();
    setTimeout(() => {
      setSent(false);
      setError('');
      setMessage(defaultMsg);
    }, 200);
  };

  const submit = (e) => {
    e.preventDefault();
    if (message.trim().length < 10) return setError('Write a short message (at least 10 characters).');
    setError('');
    setSent(true);
  };

  return (
    <Modal open={open} onClose={close} title={sent ? 'Message sent' : `Contact ${listing.seller.name}`}>
      {sent ? (
        <div className="py-4 text-center">
          <CheckCircle2 size={48} className="mx-auto text-emerald-500" />
          <p className="mt-4 font-semibold text-ink-900">Your message is on its way.</p>
          <p className="mt-1 text-sm text-ink-500">{listing.seller.responseTime}. You can continue the conversation in Messages.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/messages" className="btn-primary">Open messages</Link>
            <button onClick={close} className="btn-outline">Done</button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <p className="text-sm text-ink-500">About: <span className="font-semibold text-ink-800">{listing.title}</span></p>
          <FormField label="Your message" htmlFor="contact-msg" error={error}>
            <textarea
              id="contact-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={!!error}
              className={`input resize-none ${error ? 'input-error' : ''}`}
            />
          </FormField>
          {isRent && <p className="rounded-xl bg-ink-50 p-3 text-xs text-ink-600">Mention your rental dates so the seller can confirm availability.</p>}
          <button type="submit" className="btn-primary w-full"><Send size={16} /> Send message</button>
        </form>
      )}
    </Modal>
  );
}
