import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboard } from '../api/client';
import { Upload, Send, FileText } from 'lucide-react';

const statusColors = {
  Received: 'bg-blue-100 text-blue-700',
  'Under Discussion': 'bg-purple-100 text-purple-700',
  'In Progress': 'bg-amber-100 text-amber-700',
  Review: 'bg-indigo-100 text-indigo-700',
  Completed: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

function ProjectDetail({ project, onBack }) {
  const [messages, setMessages] = useState([]);
  const [files, setFiles] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEnd = useRef(null);

  const loadData = () => {
    dashboard.clientMessages(project.id).then((r) => setMessages(r.data));
    dashboard.clientFiles(project.id).then((r) => setFiles(r.data));
  };

  useEffect(() => { loadData(); }, [project.id]);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setSending(true);
    try {
      await dashboard.clientSendMessage(project.id, newMessage);
      setNewMessage('');
      loadData();
    } catch { /* handled */ }
    finally { setSending(false); }
  };

  const uploadFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await dashboard.clientUploadFile(project.id, file);
      loadData();
    } catch { /* handled */ }
  };

  return (
    <div>
      <button onClick={onBack} className="mb-4 text-sm text-primary-600 hover:underline">&larr; Back to projects</button>
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{project.business_name}</h2>
            <p className="text-sm text-slate-500">{project.project_type}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[project.status] || 'bg-slate-100 text-slate-700'}`}>
            {project.status}
          </span>
        </div>
        <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          <p><strong>Submitted:</strong> {new Date(project.created_at).toLocaleDateString()}</p>
          <p><strong>Style:</strong> {project.preferred_style}</p>
        </div>
        <p className="mt-4 text-sm text-slate-600">{project.project_description}</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="font-semibold text-slate-900">Messages</h3>
          <div className="mt-4 max-h-80 space-y-3 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-sm text-slate-500">No messages yet. Our team will reach out soon.</p>
            ) : messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-lg p-3 text-sm ${
                  msg.is_from_admin ? 'bg-primary-50 text-slate-800' : 'bg-slate-100 text-slate-700'
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  {msg.is_from_admin ? 'Webi Team' : 'You'} &middot; {new Date(msg.created_at).toLocaleString()}
                </p>
                <p className="mt-1">{msg.content}</p>
              </div>
            ))}
            <div ref={messagesEnd} />
          </div>
          {project.is_accepted !== false && (
            <form onSubmit={sendMessage} className="mt-4 flex gap-2">
              <input
                className="input-field flex-1"
                placeholder="Type your reply..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button type="submit" disabled={sending} className="btn-primary px-4">
                <Send size={16} />
              </button>
            </form>
          )}
        </div>

        <div className="card">
          <h3 className="font-semibold text-slate-900">Files</h3>
          <div className="mt-4 space-y-2">
            {files.map((f) => (
              <a
                key={f.id}
                href={`/api/files/${f.filename}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm hover:bg-slate-50"
              >
                <FileText size={16} className="text-primary-600" />
                <span>{f.original_name}</span>
                <span className="ml-auto text-xs text-slate-400">{f.uploaded_by_name}</span>
              </a>
            ))}
          </div>
          <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-primary-600 hover:text-primary-700">
            <Upload size={16} />
            Upload file
            <input type="file" className="hidden" onChange={uploadFile} />
          </label>
        </div>
      </div>
    </div>
  );
}

export default function ClientDashboard() {
  const { user, isClient, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!authLoading && !isClient) navigate('/login');
  }, [authLoading, isClient, navigate]);

  useEffect(() => {
    if (isClient) {
      dashboard.clientProjects()
        .then((r) => setProjects(r.data))
        .finally(() => setLoading(false));
    }
  }, [isClient]);

  if (authLoading || loading) {
    return <div className="section-padding text-center text-slate-500">Loading...</div>;
  }

  if (selected) {
    return (
      <section className="section-padding">
        <div className="container-max">
          <h1 className="mb-6 text-2xl font-bold text-slate-900">My Projects</h1>
          <ProjectDetail project={selected} onBack={() => setSelected(null)} />
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding">
      <div className="container-max">
        <h1 className="text-3xl font-bold text-slate-900">Welcome, {user?.full_name}</h1>
        <p className="mt-2 text-slate-600">View your project requests and communicate with our team.</p>

        {projects.length === 0 ? (
          <div className="card mt-8 text-center">
            <p className="text-slate-600">No projects yet.</p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {projects.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className="card w-full text-left transition hover:border-primary-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{p.business_name}</h3>
                    <p className="text-sm text-slate-500">{p.project_type}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[p.status] || 'bg-slate-100'}`}>
                    {p.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
