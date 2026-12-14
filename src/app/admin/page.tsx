'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  FolderKanban,
  Briefcase,
  Mail,
  ExternalLink,
  Github,
} from 'lucide-react';
import { API_URL } from '@/lib/api';

type Category = 'Full-Stack' | 'Frontend' | 'Component';

interface ProjectItem {
  _id: string;
  title: string;
  desc: string;
  tags: string[];
  cat: Category;
  colorBg?: string;
  link?: string;
  githubUrl?: string;
  year?: string;
  featured?: boolean;
  order?: number;
}

interface ExperienceItem {
  _id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  accent?: string;
  accentRgb?: string;
  order?: number;
}

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  status?: string;
  createdAt?: string;
}

const TOKEN_KEY = 'portfolio_admin_token';

const CAT_BG: Record<Category, string> = {
  'Full-Stack': 'rgba(184,216,240,0.18)',
  Frontend: 'rgba(197,184,240,0.18)',
  Component: 'rgba(244,197,197,0.18)',
};

const EMPTY_FORM = {
  title: '',
  desc: '',
  tags: '',
  cat: 'Full-Stack' as Category,
  link: '',
  githubUrl: '',
  year: new Date().getFullYear().toString(),
  featured: true,
  order: 1,
};

const EMPTY_EXP_FORM = {
  role: '',
  company: '',
  location: 'Chennai, India',
  period: '',
  current: true,
  summary: '',
  highlights: '',
  stack: '',
  accentPreset: 'lavender' as 'lavender' | 'peach' | 'mint' | 'rose',
  order: 1,
};

const ACCENT_PRESETS = {
  lavender: { accent: 'var(--lavender)', accentRgb: '197,184,240' },
  peach: { accent: 'var(--peach)', accentRgb: '245,200,160' },
  mint: { accent: 'var(--mint)', accentRgb: '168,223,209' },
  rose: { accent: 'var(--rose)', accentRgb: '232,160,160' },
};

const cardStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.72)',
  backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255,255,255,0.8)',
  borderRadius: '24px',
  boxShadow: '0 10px 40px rgba(180,120,120,0.1)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,0.85)',
  border: '1px solid rgba(232,160,160,0.3)',
  color: 'var(--text)',
  fontFamily: 'var(--font-body)',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontSize: '11px',
  fontWeight: 600,
  color: 'var(--text-mid)',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: '6px',
};

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // Login state
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard state
  const [tab, setTab] = useState<'projects' | 'experience' | 'messages'>('projects');
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [expForm, setExpForm] = useState(EMPTY_EXP_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved) setToken(saved);
    setReady(true);
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/projects`);
      const json = await res.json();
      if (res.ok && json.success) setProjects(json.data || []);
    } catch {
      // handled silently if offline
    }
  }, []);

  const fetchExperiences = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/experience`);
      const json = await res.json();
      if (res.ok && json.success) setExperiences(json.data || []);
    } catch {
      // handled silently if offline
    }
  }, []);

  const fetchMessages = useCallback(async (authToken: string) => {
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        return;
      }
      const json = await res.json();
      if (res.ok && json.success) setMessages(json.data || []);
    } catch {
      // handled silently
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchProjects();
    fetchExperiences();
    fetchMessages(token);
  }, [token, fetchProjects, fetchExperiences, fetchMessages]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const json = await res.json();
      if (!res.ok || !json.success || !json.token) {
        throw new Error(json.message || 'Invalid email or password');
      }
      localStorage.setItem(TOKEN_KEY, json.token);
      setToken(json.token);
      setLoginForm({ email: '', password: '' });
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setEditingId(null);
    setEditingExpId(null);
    setForm(EMPTY_FORM);
    setExpForm(EMPTY_EXP_FORM);
    setStatusMsg(null);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setStatusMsg(null);

    const payload = {
      title: form.title.trim(),
      desc: form.desc.trim(),
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      cat: form.cat,
      colorBg: CAT_BG[form.cat],
      link: form.link.trim() || '#',
      githubUrl: form.githubUrl.trim() || undefined,
      year: form.year.trim() || new Date().getFullYear().toString(),
      featured: form.featured,
      order: Number(form.order) || 1,
    };

    try {
      const url = editingId
        ? `${API_URL}/api/projects/${editingId}`
        : `${API_URL}/api/projects`;
      const res = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.status === 401) {
        handleLogout();
        throw new Error('Session expired. Please log in again.');
      }
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to save project');
      }

      setStatusMsg({
        type: 'ok',
        text: editingId ? 'Project updated!' : 'Project added to portfolio!',
      });
      setForm(EMPTY_FORM);
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Error saving project',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (p: ProjectItem) => {
    setEditingId(p._id);
    setForm({
      title: p.title,
      desc: p.desc,
      tags: (p.tags || []).join(', '),
      cat: p.cat,
      link: p.link || '',
      githubUrl: p.githubUrl || '',
      year: p.year || new Date().getFullYear().toString(),
      featured: p.featured ?? true,
      order: p.order ?? 1,
    });
    setStatusMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm('Delete this project?')) return;
    try {
      const res = await fetch(`${API_URL}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Delete failed');
      }
      setStatusMsg({ type: 'ok', text: 'Project deleted.' });
      fetchProjects();
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Error deleting project',
      });
    }
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setStatusMsg(null);

    const preset = ACCENT_PRESETS[expForm.accentPreset];
    const payload = {
      role: expForm.role.trim(),
      company: expForm.company.trim(),
      location: expForm.location.trim() || 'Chennai, India',
      period: expForm.period.trim(),
      current: expForm.current,
      summary: expForm.summary.trim(),
      highlights: expForm.highlights
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      stack: expForm.stack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      accent: preset.accent,
      accentRgb: preset.accentRgb,
      order: Number(expForm.order) || 1,
    };

    try {
      const url = editingExpId
        ? `${API_URL}/api/experience/${editingExpId}`
        : `${API_URL}/api/experience`;
      const res = await fetch(url, {
        method: editingExpId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.status === 401) {
        handleLogout();
        throw new Error('Session expired. Please log in again.');
      }
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to save experience');
      }

      setStatusMsg({
        type: 'ok',
        text: editingExpId ? 'Experience updated!' : 'Experience added!',
      });
      setExpForm(EMPTY_EXP_FORM);
      setEditingExpId(null);
      fetchExperiences();
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Error saving experience',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEditExperience = (exp: ExperienceItem) => {
    const matchedPreset =
      (Object.keys(ACCENT_PRESETS) as Array<keyof typeof ACCENT_PRESETS>).find(
        (k) => ACCENT_PRESETS[k].accent === exp.accent
      ) || 'lavender';
    setEditingExpId(exp._id);
    setExpForm({
      role: exp.role,
      company: exp.company,
      location: exp.location || 'Chennai, India',
      period: exp.period,
      current: Boolean(exp.current),
      summary: exp.summary,
      highlights: (exp.highlights || []).join('\n'),
      stack: (exp.stack || []).join(', '),
      accentPreset: matchedPreset,
      order: exp.order ?? 1,
    });
    setStatusMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteExperience = async (id: string) => {
    if (!token || !confirm('Delete this experience entry?')) return;
    try {
      const res = await fetch(`${API_URL}/api/experience/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Delete failed');
      }
      setStatusMsg({ type: 'ok', text: 'Experience deleted.' });
      fetchExperiences();
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Error deleting experience',
      });
    }
  };

  if (!ready) return null;

  return (
    <main style={{ minHeight: '100vh', padding: '40px 20px 80px', maxWidth: '1040px', margin: '0 auto' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '10px 18px', borderRadius: '100px',
            background: 'rgba(255,255,255,0.75)', border: '1px solid rgba(232,160,160,0.3)',
            color: 'var(--text)', textDecoration: 'none',
            fontFamily: 'var(--font-body)', fontSize: '13.5px', fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} strokeWidth={1.5} /> Back to Portfolio
        </Link>

        {token && (
          <button
            onClick={handleLogout}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 18px', borderRadius: '100px', border: 'none',
              background: 'rgba(244,197,197,0.45)', color: 'var(--text)',
              fontFamily: 'var(--font-body)', fontSize: '13.5px', fontWeight: 500, cursor: 'pointer',
            }}
          >
            <LogOut size={16} strokeWidth={1.5} /> Logout
          </button>
        )}
      </div>

      {/* Login View */}
      {!token ? (
        <div style={{ ...cardStyle, maxWidth: '420px', margin: '64px auto', padding: '36px 28px' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: 'var(--rose)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '8px' }}>
            Portfolio Admin
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: 400, color: 'var(--text)', marginBottom: '24px' }}>
            Sign in to manage
          </h1>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="admin@example.com"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Password</label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="••••••••"
                style={inputStyle}
              />
            </div>

            {loginError && (
              <p style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(232,160,160,0.25)', fontSize: '13px', fontFamily: 'var(--font-body)', color: 'var(--text)' }}>
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                padding: '13px', borderRadius: '12px', border: 'none',
                background: 'linear-gradient(135deg, var(--blush), var(--lavender))',
                color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '15px',
                cursor: loginLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {loginLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
            <button
              onClick={() => { setTab('projects'); setStatusMsg(null); }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '100px', border: 'none',
                background: tab === 'projects' ? 'linear-gradient(135deg, var(--blush), var(--lavender))' : 'rgba(255,255,255,0.7)',
                color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px', cursor: 'pointer',
              }}
            >
              <FolderKanban size={16} strokeWidth={1.5} /> Projects ({projects.length})
            </button>
            <button
              onClick={() => { setTab('experience'); setStatusMsg(null); }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '100px', border: 'none',
                background: tab === 'experience' ? 'linear-gradient(135deg, var(--blush), var(--lavender))' : 'rgba(255,255,255,0.7)',
                color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px', cursor: 'pointer',
              }}
            >
              <Briefcase size={16} strokeWidth={1.5} /> Experience ({experiences.length})
            </button>
            <button
              onClick={() => { setTab('messages'); setStatusMsg(null); }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '10px 20px', borderRadius: '100px', border: 'none',
                background: tab === 'messages' ? 'linear-gradient(135deg, var(--blush), var(--lavender))' : 'rgba(255,255,255,0.7)',
                color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px', cursor: 'pointer',
              }}
            >
              <Mail size={16} strokeWidth={1.5} /> Messages ({messages.length})
            </button>
          </div>

          {tab === 'projects' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', alignItems: 'start' }}>
              {/* Add / Edit Project Form */}
              <div style={{ ...cardStyle, padding: '28px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, color: 'var(--text)', marginBottom: '18px' }}>
                  {editingId ? 'Edit Project' : 'Add New Project'}
                </h2>

                <form onSubmit={handleSaveProject} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={labelStyle}>Title</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="MERN E-Commerce Platform"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Description</label>
                    <textarea
                      rows={3}
                      required
                      value={form.desc}
                      onChange={(e) => setForm({ ...form, desc: e.target.value })}
                      placeholder="What does it do & what stack did you use?"
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={labelStyle}>Category</label>
                      <select
                        value={form.cat}
                        onChange={(e) => setForm({ ...form, cat: e.target.value as Category })}
                        style={inputStyle}
                      >
                        <option value="Full-Stack">Full-Stack</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Component">Component</option>
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Year</label>
                      <input
                        type="text"
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                        placeholder="2026"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Tags (comma separated)</label>
                    <input
                      type="text"
                      required
                      value={form.tags}
                      onChange={(e) => setForm({ ...form, tags: e.target.value })}
                      placeholder="MongoDB, Express.js, React, Node.js"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Live URL</label>
                    <input
                      type="text"
                      value={form.link}
                      onChange={(e) => setForm({ ...form, link: e.target.value })}
                      placeholder="https://your-app.vercel.app"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>GitHub URL (optional)</label>
                    <input
                      type="text"
                      value={form.githubUrl}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      placeholder="https://github.com/Sathishm2002/..."
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      />
                      Featured
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label style={{ ...labelStyle, marginBottom: 0 }}>Order</label>
                      <input
                        type="number"
                        value={form.order}
                        onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                        style={{ ...inputStyle, width: '72px', padding: '8px 10px' }}
                      />
                    </div>
                  </div>

                  {statusMsg && (
                    <p style={{
                      padding: '10px 12px', borderRadius: '10px', fontSize: '13px', fontFamily: 'var(--font-body)',
                      background: statusMsg.type === 'ok' ? 'rgba(168,223,209,0.35)' : 'rgba(232,160,160,0.3)',
                      color: 'var(--text)',
                    }}>
                      {statusMsg.text}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="submit"
                      disabled={saving}
                      style={{
                        flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        padding: '13px', borderRadius: '12px', border: 'none',
                        background: 'linear-gradient(135deg, var(--blush), var(--lavender))',
                        color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px',
                        cursor: saving ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <Plus size={16} strokeWidth={1.75} />
                      {saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}
                        style={{
                          padding: '13px 18px', borderRadius: '12px',
                          border: '1px solid rgba(232,160,160,0.35)', background: 'rgba(255,255,255,0.7)',
                          color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontSize: '14px', cursor: 'pointer',
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Existing Projects List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {projects.length === 0 ? (
                  <div style={{ ...cardStyle, padding: '28px', textAlign: 'center', fontFamily: 'var(--font-body)', color: 'var(--text-soft)' }}>
                    No projects in database yet. Add your first project!
                  </div>
                ) : (
                  projects.map((p) => (
                    <div key={p._id} style={{ ...cardStyle, padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                        <div>
                          <span style={{
                            display: 'inline-block', padding: '3px 10px', borderRadius: '100px',
                            background: 'rgba(197,184,240,0.3)', fontFamily: 'var(--font-body)', fontSize: '11px',
                            fontWeight: 500, color: 'var(--text)', marginBottom: '6px',
                          }}>
                            {p.cat} {p.year ? `• ${p.year}` : ''}
                          </span>
                          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 400, color: 'var(--text)' }}>
                            {p.title}
                          </h3>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => handleEdit(p)}
                            title="Edit"
                            style={{ width: 32, height: 32, borderRadius: '10px', border: 'none', background: 'rgba(184,216,240,0.35)', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <Pencil size={14} strokeWidth={1.5} />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id)}
                            title="Delete"
                            style={{ width: 32, height: 32, borderRadius: '10px', border: 'none', background: 'rgba(244,197,197,0.5)', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-mid)', lineHeight: 1.6, marginBottom: '10px' }}>
                        {p.desc}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                        {p.tags?.map((t) => (
                          <span key={t} style={{ padding: '3px 9px', borderRadius: '100px', background: 'rgba(255,255,255,0.8)', fontSize: '11px', fontFamily: 'var(--font-body)', color: 'var(--text-mid)' }}>
                            {t}
                          </span>
                        ))}
                        {p.link && p.link !== '#' && (
                          <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 'auto', color: 'var(--text-mid)' }}>
                            <ExternalLink size={14} />
                          </a>
                        )}
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-mid)' }}>
                            <Github size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : tab === 'experience' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', alignItems: 'start' }}>
              {/* Add / Edit Experience Form */}
              <div style={{ ...cardStyle, padding: '28px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 400, color: 'var(--text)', marginBottom: '18px' }}>
                  {editingExpId ? 'Edit Experience' : 'Add Experience'}
                </h2>

                <form onSubmit={handleSaveExperience} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={labelStyle}>Role / Job Title</label>
                    <input
                      type="text"
                      required
                      value={expForm.role}
                      onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                      placeholder="MERN Stack Developer"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Company Name</label>
                    <input
                      type="text"
                      required
                      value={expForm.company}
                      onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                      placeholder="Your Current Company"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={labelStyle}>Period</label>
                      <input
                        type="text"
                        required
                        value={expForm.period}
                        onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                        placeholder="Jan 2025 – Present"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Location</label>
                      <input
                        type="text"
                        value={expForm.location}
                        onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                        placeholder="Chennai, India"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Summary</label>
                    <textarea
                      rows={2}
                      required
                      value={expForm.summary}
                      onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })}
                      placeholder="Brief overview of your role..."
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Highlights (one per line)</label>
                    <textarea
                      rows={3}
                      value={expForm.highlights}
                      onChange={(e) => setExpForm({ ...expForm, highlights: e.target.value })}
                      placeholder={'Built REST APIs with Express & MongoDB\nDesigned responsive Next.js UIs'}
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={expForm.stack}
                      onChange={(e) => setExpForm({ ...expForm, stack: e.target.value })}
                      placeholder="MongoDB, Express.js, React, Node.js"
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={expForm.current}
                        onChange={(e) => setExpForm({ ...expForm, current: e.target.checked })}
                      />
                      Current Role
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label style={{ ...labelStyle, marginBottom: 0 }}>Accent</label>
                      <select
                        value={expForm.accentPreset}
                        onChange={(e) => setExpForm({ ...expForm, accentPreset: e.target.value as keyof typeof ACCENT_PRESETS })}
                        style={{ ...inputStyle, width: '110px', padding: '8px 10px' }}
                      >
                        <option value="lavender">Lavender</option>
                        <option value="peach">Peach</option>
                        <option value="mint">Mint</option>
                        <option value="rose">Rose</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <label style={{ ...labelStyle, marginBottom: 0 }}>Order</label>
                      <input
                        type="number"
                        value={expForm.order}
                        onChange={(e) => setExpForm({ ...expForm, order: Number(e.target.value) })}
                        style={{ ...inputStyle, width: '68px', padding: '8px 10px' }}
                      />
                    </div>
                  </div>

                  {statusMsg && (
                    <p style={{
                      padding: '10px 12px', borderRadius: '10px', fontSize: '13px', fontFamily: 'var(--font-body)',
                      background: statusMsg.type === 'ok' ? 'rgba(168,223,209,0.35)' : 'rgba(232,160,160,0.3)',
                      color: 'var(--text)',
                    }}>
                      {statusMsg.text}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="submit"
                      disabled={saving}
                      style={{
                        flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        padding: '13px', borderRadius: '12px', border: 'none',
                        background: 'linear-gradient(135deg, var(--blush), var(--lavender))',
                        color: 'var(--text)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px',
                        cursor: saving ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <Plus size={16} strokeWidth={1.75} />
                      {saving ? 'Saving...' : editingExpId ? 'Update Experience' : 'Add Experience'}
                    </button>
                    {editingExpId && (
                      <button
                        type="button"
                        onClick={() => { setEditingExpId(null); setExpForm(EMPTY_EXP_FORM); }}
                        style={{
                          padding: '13px 18px', borderRadius: '12px',
                          border: '1px solid rgba(232,160,160,0.35)', background: 'rgba(255,255,255,0.7)',
                          color: 'var(--text-mid)', fontFamily: 'var(--font-body)', fontSize: '14px', cursor: 'pointer',
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Existing Experiences List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {experiences.length === 0 ? (
                  <div style={{ ...cardStyle, padding: '28px', textAlign: 'center', fontFamily: 'var(--font-body)', color: 'var(--text-soft)' }}>
                    No experience entries in database yet. Add your current role!
                  </div>
                ) : (
                  experiences.map((exp) => (
                    <div key={exp._id} style={{ ...cardStyle, padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                            {exp.current && (
                              <span style={{ padding: '3px 10px', borderRadius: '100px', background: 'rgba(168,223,209,0.45)', fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600, color: 'var(--text)' }}>
                                Current
                              </span>
                            )}
                            <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-soft)' }}>
                              {exp.period} • {exp.location}
                            </span>
                          </div>
                          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 400, color: 'var(--text)' }}>
                            {exp.role}
                          </h3>
                          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'var(--text-mid)' }}>
                            {exp.company}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => handleEditExperience(exp)}
                            title="Edit"
                            style={{ width: 32, height: 32, borderRadius: '10px', border: 'none', background: 'rgba(184,216,240,0.35)', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <Pencil size={14} strokeWidth={1.5} />
                          </button>
                          <button
                            onClick={() => handleDeleteExperience(exp._id)}
                            title="Delete"
                            style={{ width: 32, height: 32, borderRadius: '10px', border: 'none', background: 'rgba(244,197,197,0.5)', color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-mid)', lineHeight: 1.6, marginBottom: '10px' }}>
                        {exp.summary}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {exp.stack?.map((s) => (
                          <span key={s} style={{ padding: '3px 9px', borderRadius: '100px', background: 'rgba(255,255,255,0.8)', fontSize: '11px', fontFamily: 'var(--font-body)', color: 'var(--text-mid)' }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            /* Contact Messages Tab */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {messages.length === 0 ? (
                <div style={{ ...cardStyle, padding: '32px', textAlign: 'center', fontFamily: 'var(--font-body)', color: 'var(--text-soft)' }}>
                  No contact messages yet.
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m._id} style={{ ...cardStyle, padding: '22px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 400, color: 'var(--text)' }}>{m.name}</strong>
                        <span style={{ marginLeft: '10px', fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--text-soft)' }}>{m.email}</span>
                      </div>
                      {m.createdAt && (
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--text-soft)' }}>
                          {new Date(m.createdAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-mid)', lineHeight: 1.65 }}>
                      {m.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}

