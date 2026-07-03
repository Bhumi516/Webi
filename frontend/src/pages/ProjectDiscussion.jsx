import { useState } from 'react';
import { CheckCircle, Upload } from 'lucide-react';
import Seo from '../components/Seo';
import { projects } from '../api/client';

const projectTypes = [
  'Business Website', 'Portfolio Website', 'E-commerce Website', 'Landing Page',
  'Educational Website', 'Restaurant Website', 'Healthcare Website', 'Booking Website',
  'Custom Web Application', 'Website Redesign', 'Website Maintenance', 'Other',
];

const styles = [
  'Modern & Minimal', 'Corporate & Professional', 'Creative & Bold',
  'Elegant & Luxury', 'Friendly & Approachable', 'Not sure yet',
];

const businessCategories = [
  'Retail', 'Healthcare', 'Education', 'Restaurant & Food', 'Technology',
  'Professional Services', 'Real Estate', 'Non-Profit', 'Creative & Design', 'Other',
];

export default function ProjectDiscussion() {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', business_name: '', business_category: '',
    project_type: '', preferred_style: '', required_features: '', project_description: '',
    reference_website: '',
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.full_name.trim()) errs.full_name = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.phone.trim()) errs.phone = 'Required';
    if (!form.business_name.trim()) errs.business_name = 'Required';
    if (!form.business_category) errs.business_category = 'Required';
    if (!form.project_type) errs.project_type = 'Required';
    if (!form.preferred_style) errs.preferred_style = 'Required';
    if (!form.required_features.trim() || form.required_features.length < 10) errs.required_features = 'Please describe features (min 10 chars)';
    if (!form.project_description.trim() || form.project_description.length < 20) errs.project_description = 'Please describe your project (min 20 chars)';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });
      files.forEach((file) => formData.append('files', file));

      await projects.submit(formData);
      setSubmitted(true);
    } catch {
      setErrors({ form: 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <section className="section-padding">
        <div className="container-max max-w-2xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-slate-900">Thank You!</h1>
          <p className="mt-4 text-lg text-slate-600">
            Your project request has been received. We will review your requirements
            and contact you shortly to discuss your project.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            You can log in with your email once we set up your client account to track your project.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <Seo
        title="Start Your Project"
        description="Tell Webi about your business and we'll customize a website built for your goals. No automated quotes — personal discussion."
        path="/start-project"
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Start Your Project</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Tell us about your business and project requirements. We'll review everything
            and reach out personally to discuss your vision — no automated quotes, no hidden pricing.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.form && (
              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">{errors.form}</div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="label-field">Full Name *</label>
                <input className="input-field" value={form.full_name} onChange={(e) => update('full_name', e.target.value)} />
                {errors.full_name && <p className="mt-1 text-xs text-red-500">{errors.full_name}</p>}
              </div>
              <div>
                <label className="label-field">Email *</label>
                <input type="email" className="input-field" value={form.email} onChange={(e) => update('email', e.target.value)} />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
              <div>
                <label className="label-field">Phone Number *</label>
                <input type="tel" className="input-field" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
              </div>
              <div>
                <label className="label-field">Business Name *</label>
                <input className="input-field" value={form.business_name} onChange={(e) => update('business_name', e.target.value)} />
                {errors.business_name && <p className="mt-1 text-xs text-red-500">{errors.business_name}</p>}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="label-field">Business Category *</label>
                <select className="input-field" value={form.business_category} onChange={(e) => update('business_category', e.target.value)}>
                  <option value="">Select category</option>
                  {businessCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.business_category && <p className="mt-1 text-xs text-red-500">{errors.business_category}</p>}
              </div>
              <div>
                <label className="label-field">Project Type *</label>
                <select className="input-field" value={form.project_type} onChange={(e) => update('project_type', e.target.value)}>
                  <option value="">Select type</option>
                  {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.project_type && <p className="mt-1 text-xs text-red-500">{errors.project_type}</p>}
              </div>
            </div>

            <div>
              <label className="label-field">Preferred Style *</label>
              <select className="input-field" value={form.preferred_style} onChange={(e) => update('preferred_style', e.target.value)}>
                <option value="">Select style</option>
                {styles.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.preferred_style && <p className="mt-1 text-xs text-red-500">{errors.preferred_style}</p>}
            </div>

            <div>
              <label className="label-field">Required Features *</label>
              <textarea
                className="input-field min-h-[100px]"
                placeholder="e.g., Contact form, blog, image gallery, booking system..."
                value={form.required_features}
                onChange={(e) => update('required_features', e.target.value)}
              />
              {errors.required_features && <p className="mt-1 text-xs text-red-500">{errors.required_features}</p>}
            </div>

            <div>
              <label className="label-field">Project Description *</label>
              <textarea
                className="input-field min-h-[120px]"
                placeholder="Describe your business, goals, and what you want your website to achieve..."
                value={form.project_description}
                onChange={(e) => update('project_description', e.target.value)}
              />
              {errors.project_description && <p className="mt-1 text-xs text-red-500">{errors.project_description}</p>}
            </div>

            <div>
              <label className="label-field">Reference Website (optional)</label>
              <input
                className="input-field"
                placeholder="https://example.com"
                value={form.reference_website}
                onChange={(e) => update('reference_website', e.target.value)}
              />
            </div>

            <div>
              <label className="label-field">Upload Files (optional)</label>
              <div className="flex items-center gap-4">
                <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-600 hover:border-primary-400 hover:text-primary-600">
                  <Upload size={18} />
                  Choose files
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.gif,.zip,.txt,.svg"
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                  />
                </label>
                {files.length > 0 && (
                  <span className="text-sm text-slate-500">{files.length} file(s) selected</span>
                )}
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
              {submitting ? 'Sending...' : 'Send Project Request'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
