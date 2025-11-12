import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    phone: '',
    postalCode: '',
    location: '',
    message: '',
  });
  const [status, setStatus] = useState({ sending: false, ok: null, error: '' });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ sending: true, ok: null, error: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Failed to send');
      setStatus({ sending: false, ok: true, error: '' });
      setForm({ firstName: '', lastName: '', email: '', company: '', jobTitle: '', phone: '', postalCode: '', location: '', message: '' });
    } catch (err) {
      setStatus({ sending: false, ok: false, error: err?.message || 'Error' });
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head">
          <h2>Contact Us</h2>
          <p className="section-sub">Get in touch with our team.</p>
        </div>

        <form onSubmit={onSubmit} className="contact-form" style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input name="firstName" required placeholder="First name*" value={form.firstName} onChange={update} />
            <input name="lastName" required placeholder="Last name*" value={form.lastName} onChange={update} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input name="email" type="email" required placeholder="Email*" value={form.email} onChange={update} />
            <input name="company" placeholder="Company*" required value={form.company} onChange={update} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input name="jobTitle" placeholder="Job title*" required value={form.jobTitle} onChange={update} />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={update} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <input name="postalCode" placeholder="Zip/Postal code*" required value={form.postalCode} onChange={update} />
            <input name="location" placeholder="Location" value={form.location} onChange={update} />
          </div>
          <textarea name="message" required placeholder="Your message" rows={4} value={form.message} onChange={update} />

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button className="btn btn-primary" type="submit" disabled={status.sending}>
              {status.sending ? 'Sending…' : 'Submit'}
            </button>
            {status.ok && <span style={{ color: 'green' }}>Message sent!</span>}
            {status.ok === false && <span style={{ color: '#b91c1c' }}>{status.error}</span>}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
