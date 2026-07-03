import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Seo from '../components/Seo';
import { contact } from '../api/client';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.subject.trim()) errs.subject = 'Required';
    if (!form.message.trim() || form.message.length < 10) errs.message = 'Message too short';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await contact.submit(form);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setErrors({ form: 'Failed to send. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact Webi"
        description="Contact Webi to discuss how we can customize websites for your business. We respond promptly to every inquiry."
        path="/contact"
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Contact Us</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Have a question? We'd love to hear from you. Send us a message and we'll respond promptly.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Get in Touch</h2>
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                    <Mail className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Email</p>
                    <p className="text-slate-600">bhumi.bhadre5@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                    <Phone className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Phone</p>
                    <p className="text-slate-600">7350XXXXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                    <MapPin className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Address</p>
                    <p className="text-slate-600">123 Web Street, Digital City, DC 10001</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="#" className="text-slate-400 hover:text-primary-600" aria-label="Twitter">𝕏</a>
                <a href="#" className="text-slate-400 hover:text-primary-600" aria-label="LinkedIn">in</a>
                <a href="#" className="text-slate-400 hover:text-primary-600" aria-label="GitHub">GH</a>
              </div>
            </div>

            <div className="card">
              {submitted ? (
                <div className="text-center py-8">
                  <p className="text-lg font-semibold text-green-600">Message sent successfully!</p>
                  <p className="mt-2 text-slate-600">We'll get back to you soon.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline mt-4">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errors.form && <div className="text-sm text-red-500">{errors.form}</div>}
                  <div>
                    <label className="label-field">Name *</label>
                    <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="label-field">Email *</label>
                    <input type="email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="label-field">Phone</label>
                    <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-field">Subject *</label>
                    <input className="input-field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                    {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
                  </div>
                  <div>
                    <label className="label-field">Message *</label>
                    <textarea className="input-field min-h-[120px]" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                  </div>
                  <button type="submit" disabled={submitting} className="btn-primary w-full">
                    <Send size={16} className="mr-2" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
