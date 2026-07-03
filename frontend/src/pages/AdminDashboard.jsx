import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboard, portfolio, testimonials, contact } from '../api/client';
import { Send, Upload, FileText, Plus, Trash2, Check, X } from 'lucide-react';

const STATUSES = ['Received', 'Under Discussion', 'In Progress', 'Review', 'Completed', 'Rejected'];

const statusColors = {
  Received: 'bg-blue-100 text-blue-700',
  'Under Discussion': 'bg-purple-100 text-purple-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Review: 'bg-indigo-100 text-indigo-700',
  Completed: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

function ProjectManager({ project, onUpdate }) {
  const [messages, setMessages] = useState([]);
  const [files, setFiles] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [clientPassword, setClientPassword] = useState(null);
  const messagesEnd = useRef(null);

  const loadData = () => {
    dashboard.adminMessages(project.id).then((r) => setMessages(r.data));
    dashboard.adminFiles(project.id).then((r) => setFiles(r.data));
  };

  useEffect(() => { loadData(); }, [project.id]);
  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleAccept = async (accepted) => {
    const res = await dashboard.adminAcceptReject(project.id, accepted);
    if (res.data.client_password) setClientPassword(res.data.client_password);
    onUpdate();
  };

  const handleStatus = async (status) => {
    await dashboard.adminUpdateStatus(project.id, status);
    onUpdate();
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    await dashboard.adminSendMessage(project.id, newMessage);
    setNewMessage('');
    loadData();
  };

  const uploadFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await dashboard.adminUploadFile(project.id, file);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{project.full_name}</h3>
            <p className="text-sm text-slate-500">{project.email} &middot; {project.phone}</p>
            <p className="mt-1 font-medium">{project.business_name} — {project.project_type}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[project.status]}`}>
            {project.status}
          </span>
        </div>

        <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          <p><strong>Category:</strong> {project.business_category}</p>
          <p><strong>Style:</strong> {project.preferred_style}</p>
          <p><strong>Features:</strong> {project.required_features}</p>
          {project.reference_website && <p><strong>Reference:</strong> {project.reference_website}</p>}
        </div>
        <p className="mt-3 text-sm text-slate-600">{project.project_description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.is_accepted === null && (
            <>
              <button onClick={() => handleAccept(true)} className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700">
                <Check size={14} /> Accept
              </button>
              <button onClick={() => handleAccept(false)} className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">
                <X size={14} /> Reject
              </button>
            </>
          )}
          <select
            value={project.status}
            onChange={(e) => handleStatus(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {clientPassword && (
          <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Client login password generated: <strong>{clientPassword}</strong>
            <br />Share this securely with the client ({project.email}).
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h4 className="font-semibold">Messages</h4>
          <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">
            {messages.map((msg) => (
              <div key={msg.id} className={`rounded-lg p-2 text-sm ${msg.is_from_admin ? 'bg-primary-50' : 'bg-slate-100'}`}>
                <p className="text-xs text-slate-500">{msg.sender_name} &middot; {new Date(msg.created_at).toLocaleString()}</p>
                <p>{msg.content}</p>
              </div>
            ))}
            <div ref={messagesEnd} />
          </div>
          <form onSubmit={sendMessage} className="mt-3 flex gap-2">
            <input className="input-field flex-1" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Message client..." />
            <button type="submit" className="btn-primary px-3"><Send size={16} /></button>
          </form>
        </div>

        <div className="card">
          <h4 className="font-semibold">Files</h4>
          <div className="mt-3 space-y-2">
            {files.map((f) => (
              <a key={f.id} href={`/api/files/${f.filename}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 rounded border p-2 text-sm hover:bg-slate-50">
                <FileText size={14} className="text-primary-600" />
                {f.original_name}
              </a>
            ))}
          </div>
          <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-primary-600">
            <Upload size={14} /> Upload file
            <input type="file" className="hidden" onChange={uploadFile} />
          </label>
        </div>
      </div>
    </div>
  );
}

function PortfolioManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', category: '', description: '', image_url: '', live_demo_url: '', technologies: '' });
  const [showForm, setShowForm] = useState(false);

  const load = () => portfolio.getAllAdmin().then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await portfolio.create(form);
    setForm({ title: '', category: '', description: '', image_url: '', live_demo_url: '', technologies: '' });
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this item?')) {
      await portfolio.delete(id);
      load();
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Portfolio</h3>
        <button onClick={() => setShowForm(!showForm)} className="btn-outline text-xs"><Plus size={14} className="mr-1" /> Add</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="card mt-4 grid gap-3 sm:grid-cols-2">
          <input className="input-field" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input className="input-field" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
          <input className="input-field sm:col-span-2" placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} required />
          <textarea className="input-field sm:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input className="input-field" placeholder="Live Demo URL" value={form.live_demo_url} onChange={(e) => setForm({ ...form, live_demo_url: e.target.value })} />
          <input className="input-field" placeholder="Technologies" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
          <button type="submit" className="btn-primary sm:col-span-2">Save</button>
        </form>
      )}
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-slate-500">{item.category}</p>
            </div>
            <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ client_name: '', company: '', review: '', rating: 5 });
  const [showForm, setShowForm] = useState(false);

  const load = () => testimonials.getAllAdmin().then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await testimonials.create(form);
    setForm({ client_name: '', company: '', review: '', rating: 5 });
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (confirm('Delete?')) { await testimonials.delete(id); load(); }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Testimonials</h3>
        <button onClick={() => setShowForm(!showForm)} className="btn-outline text-xs"><Plus size={14} className="mr-1" /> Add</button>
      </div>
      {showForm && (
        <form onSubmit={handleCreate} className="card mt-4 space-y-3">
          <input className="input-field" placeholder="Client Name" value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} required />
          <input className="input-field" placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
          <textarea className="input-field" placeholder="Review" value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} required />
          <button type="submit" className="btn-primary">Save</button>
        </form>
      )}
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="font-medium">{item.client_name} — {item.company}</p>
              <p className="text-xs text-slate-500 line-clamp-1">{item.review}</p>
            </div>
            <button onClick={() => handleDelete(item.id)} className="text-red-500"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [contacts, setContacts] = useState([]);

  const loadProjects = () => dashboard.adminProjects().then((r) => setProjects(r.data));

  useEffect(() => {
    if (!authLoading && !isAdmin) navigate('/login');
  }, [authLoading, isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) {
      loadProjects();
      contact.getSubmissions().then((r) => setContacts(r.data)).catch(() => {});
    }
  }, [isAdmin]);

  if (authLoading) return <div className="section-padding text-center">Loading...</div>;

  const tabs = [
    { id: 'projects', label: 'Projects' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contacts', label: 'Contact Forms' },
  ];

  return (
    <section className="section-padding">
      <div className="container-max">
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setSelected(null); }}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                tab === t.id ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'projects' && (
          <div className="mt-6">
            {selected ? (
              <>
                <button onClick={() => { setSelected(null); loadProjects(); }} className="mb-4 text-sm text-primary-600 hover:underline">&larr; All projects</button>
                <ProjectManager project={selected} onUpdate={loadProjects} />
              </>
            ) : (
              <div className="space-y-3">
                {projects.map((p) => (
                  <button key={p.id} onClick={() => setSelected(p)} className="card w-full text-left hover:border-primary-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{p.business_name} — {p.full_name}</p>
                        <p className="text-sm text-slate-500">{p.project_type} &middot; {p.email}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[p.status]}`}>{p.status}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'portfolio' && <div className="mt-6"><PortfolioManager /></div>}
        {tab === 'testimonials' && <div className="mt-6"><TestimonialManager /></div>}
        {tab === 'contacts' && (
          <div className="mt-6 space-y-3">
            {contacts.map((c) => (
              <div key={c.id} className="card">
                <p className="font-semibold">{c.name} — {c.subject}</p>
                <p className="text-sm text-slate-500">{c.email} &middot; {new Date(c.created_at).toLocaleString()}</p>
                <p className="mt-2 text-sm text-slate-600">{c.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
