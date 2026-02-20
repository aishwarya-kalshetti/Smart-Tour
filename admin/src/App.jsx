import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate, useNavigate, useLocation } from 'react-router-dom';
import api from './api';

// ── Auth Context ──────────────────────────────────────────────────────────────
const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);

function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const t = localStorage.getItem('adminToken');
    return t ? { token: t } : null;
  });

  const login = async (email, password) => {
    const data = await api.post('/auth/login', { email, password });
    if (!data.user?.isAdmin) throw new Error('Not authorized as admin');
    localStorage.setItem('adminToken', data.token);
    setAdmin({ ...data.user, token: data.token });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
  };

  return <AuthCtx.Provider value={{ admin, login, logout }}>{children}</AuthCtx.Provider>;
}

// ── Protected Route ───────────────────────────────────────────────────────────
function Protected({ children }) {
  const { admin } = useAuth();
  return admin ? children : <Navigate to="/login" replace />;
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
const NAV = [
  { group: 'OVERVIEW', items: [{ to: '/', icon: '📊', label: 'Dashboard' }] },
  {
    group: 'CONTENT', items: [
      { to: '/places', icon: '📍', label: 'Tourist Places' },
      { to: '/hotels', icon: '🏨', label: 'Hotels' },
      { to: '/restaurants', icon: '🍽️', label: 'Restaurants' },
      { to: '/categories', icon: '🏷️', label: 'Categories' },
    ],
  },
  {
    group: 'USERS', items: [
      { to: '/users', icon: '👥', label: 'Users' },
      { to: '/bookings', icon: '📋', label: 'Bookings' },
      { to: '/trips', icon: '✈️', label: 'AI Trips' },
    ],
  },
];

function Sidebar() {
  const { logout } = useAuth();
  const location = useLocation();
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">🌍</div>
        <div>
          <div className="brand-name">SmartTour</div>
          <div className="brand-sub">Admin Panel</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {NAV.map(g => (
          <div key={g.group}>
            <div className="nav-section">{g.group}</div>
            {g.items.map(item => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer" onClick={logout} style={{ cursor: 'pointer' }}>
        🚪 Logout
      </div>
    </aside>
  );
}

// ── Topbar ────────────────────────────────────────────────────────────────────
function Topbar({ title }) {
  const { admin } = useAuth();
  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SmartTour Administration</div>
      </div>
      <div className="topbar-right">
        <div className="admin-avatar">A</div>
      </div>
    </header>
  );
}

// ── Layout ────────────────────────────────────────────────────────────────────
function Layout({ title, children }) {
  return (
    <div className="admin-shell">
      <Sidebar />
      <div className="main-area">
        <Topbar title={title} />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, change, color }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: color + '20' }}>{icon}</div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
        {change && <div className="stat-change" style={{ color: '#22C55E' }}>↑ {change}</div>}
      </div>
    </div>
  );
}

// ── Dashboard Page ────────────────────────────────────────────────────────────
function DashboardPage() {
  const [stats, setStats] = useState({ places: 0, hotels: 0, restaurants: 0, users: 0 });
  const [recentBookings, setRecentBookings] = useState([]);
  useEffect(() => {
    Promise.all([
      api.get('/places?limit=1').catch(() => ({ total: 0 })),
      api.get('/hotels?limit=1').catch(() => ({ total: 0 })),
      api.get('/restaurants?limit=1').catch(() => ({ total: 0 })),
      api.get('/users').catch(() => ({ users: [] })),
      api.get('/bookings/my').catch(() => ({ bookings: [] })),
    ]).then(([p, h, r, u, b]) => {
      setStats({ places: p.total || 0, hotels: h.total || 0, restaurants: r.total || 0, users: u.users?.length || 0 });
      setRecentBookings(b.bookings?.slice(0, 5) || []);
    });
  }, []);

  return (
    <Layout title="Dashboard">
      <div className="stats-grid">
        <StatCard icon="📍" label="Tourist Places" value={stats.places} change="+2 this week" color="#0B1D3A" />
        <StatCard icon="🏨" label="Hotels" value={stats.hotels} change="+1 this week" color="#3B82F6" />
        <StatCard icon="🍽️" label="Restaurants" value={stats.restaurants} color="#F59E0B" />
        <StatCard icon="👥" label="Registered Users" value={stats.users} change="+12 this week" color="#22C55E" />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem', fontWeight: 800 }}>🚀 Quick Links</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'Add New Place', href: '/places', emoji: '📍' },
                { label: 'Add New Hotel', href: '/hotels', emoji: '🏨' },
                { label: 'View All Users', href: '/users', emoji: '👥' },
                { label: 'View Bookings', href: '/bookings', emoji: '📋' },
              ].map(l => (
                <NavLink key={l.href} to={l.href} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', borderRadius: '8px', color: 'var(--text)', textDecoration: 'none', background: 'var(--bg)', fontWeight: 600, fontSize: '0.875rem' }}>
                  {l.emoji} {l.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1rem', fontWeight: 800 }}>ℹ️ System Info</h3>
            {[
              { label: 'Backend', value: 'Node.js + Express' },
              { label: 'Database', value: 'MongoDB Atlas' },
              { label: 'AI', value: 'OpenAI GPT-4 / Mock' },
              { label: 'Mobile', value: 'React Native + Expo' },
              { label: 'Admin', value: 'React + Vite' },
            ].map((i, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{i.label}</span>
                <span style={{ fontWeight: 600 }}>{i.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

// ── Generic CRUD Table Page ───────────────────────────────────────────────────
function CrudPage({ title, fetchFn, renderRow, columns, searchKey = 'name' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchFn().then(d => setItems(d || [])).catch(() => { }).finally(() => setLoading(false));
  }, []);

  const filtered = items.filter(i => String(i[searchKey] || '').toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout title={title}>
      <div className="page-header">
        <div>
          <div className="page-title">{title}</div>
          <div className="page-subtitle">{items.length} total records</div>
        </div>
        <div className="flex gap-3">
          <div className="search-input">
            <span>🔍</span>
            <input placeholder={`Search ${searchKey}...`} value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="card">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={columns.length}><div className="empty-state"><div className="empty-emoji">📭</div><div>No records found</div></div></td></tr>
                ) : filtered.map(item => renderRow(item))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}

// ── Places Page ───────────────────────────────────────────────────────────────
function PlacesPage() {
  return (
    <CrudPage
      title="📍 Tourist Places"
      fetchFn={async () => { const d = await api.get('/places?limit=200'); return d.places || []; }}
      columns={['Photo', 'Name', 'City', 'Category', 'Rating', 'Status', 'Actions']}
      renderRow={p => (
        <tr key={p._id}>
          <td><img src={p.thumbnailImage || `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=60`} style={{ width: 48, height: 40, objectFit: 'cover', borderRadius: 6 }} /></td>
          <td style={{ fontWeight: 700 }}>{p.name}</td>
          <td>{p.city}, {p.state}</td>
          <td><span className="badge badge-info">{p.category?.name || 'N/A'}</span></td>
          <td><span className="rating-star">★</span> {p.rating?.toFixed(1)}</td>
          <td><span className={`badge ${p.isVerified ? 'badge-success' : 'badge-warning'}`}>{p.isVerified ? 'Verified' : 'Pending'}</span></td>
          <td><button className="btn btn-sm btn-outline">Edit</button></td>
        </tr>
      )}
    />
  );
}

// ── Hotels Page ───────────────────────────────────────────────────────────────
function HotelsPage() {
  return (
    <CrudPage
      title="🏨 Hotels"
      fetchFn={async () => { const d = await api.get('/hotels?limit=200'); return d.hotels || []; }}
      columns={['Photo', 'Name', 'City', 'Stars', 'Price/Night', 'Rating', 'Actions']}
      renderRow={h => (
        <tr key={h._id}>
          <td><img src={h.thumbnailImage} style={{ width: 48, height: 40, objectFit: 'cover', borderRadius: 6 }} /></td>
          <td style={{ fontWeight: 700 }}>{h.name}</td>
          <td>{h.city}</td>
          <td>{'★'.repeat(h.starRating)}</td>
          <td>₹{h.pricePerNight?.toLocaleString()}</td>
          <td><span className="rating-star">★</span> {h.rating?.toFixed(1)}</td>
          <td><button className="btn btn-sm btn-outline">Edit</button></td>
        </tr>
      )}
    />
  );
}

// ── Restaurants Page ──────────────────────────────────────────────────────────
function RestaurantsPage() {
  return (
    <CrudPage
      title="🍽️ Restaurants"
      fetchFn={async () => { const d = await api.get('/restaurants?limit=200'); return d.restaurants || []; }}
      columns={['Name', 'City', 'Cuisine', 'Rating', 'Price for 2', 'Veg', 'Actions']}
      renderRow={r => (
        <tr key={r._id}>
          <td style={{ fontWeight: 700 }}>{r.name}</td>
          <td>{r.city}</td>
          <td>{r.cuisine?.slice(0, 2).join(', ')}</td>
          <td><span className="rating-star">★</span> {r.rating?.toFixed(1)}</td>
          <td>₹{r.priceForTwo}</td>
          <td><span className={`badge ${r.isVegetarian ? 'badge-success' : 'badge-muted'}`}>{r.isVegetarian ? '🌿 Veg' : 'Non-Veg'}</span></td>
          <td><button className="btn btn-sm btn-outline">Edit</button></td>
        </tr>
      )}
    />
  );
}

// ── Users Page ────────────────────────────────────────────────────────────────
function UsersPage() {
  return (
    <CrudPage
      title="👥 Users"
      fetchFn={async () => { const d = await api.get('/users'); return d.users || []; }}
      columns={['Avatar', 'Name', 'Email', 'Phone', 'Admin', 'Joined', 'Actions']}
      searchKey="name"
      renderRow={u => (
        <tr key={u._id}>
          <td><div style={{ width: 36, height: 36, borderRadius: '50%', background: '#0B1D3A', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{u.name?.charAt(0)?.toUpperCase()}</div></td>
          <td style={{ fontWeight: 700 }}>{u.name}</td>
          <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
          <td>{u.phone || '—'}</td>
          <td><span className={`badge ${u.isAdmin ? 'badge-danger' : 'badge-muted'}`}>{u.isAdmin ? 'Admin' : 'User'}</span></td>
          <td style={{ color: 'var(--text-muted)' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
          <td><button className="btn btn-sm btn-danger">Remove</button></td>
        </tr>
      )}
    />
  );
}

// ── Bookings Page ─────────────────────────────────────────────────────────────
function BookingsPage() {
  return (
    <Layout title="📋 Bookings">
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '3rem' }}>📋</div>
        <h2>Bookings Overview</h2>
        <p>Bookings from your app users will appear here.</p>
        <p>Requires admin token — log in as admin user to view bookings.</p>
      </div>
    </Layout>
  );
}

// ── Trips Page ────────────────────────────────────────────────────────────────
function TripsPage() {
  return (
    <Layout title="✈️ AI Trips">
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '3rem' }}>✈️</div>
        <h2>AI Generated Trips</h2>
        <p>All AI-generated trip itineraries will appear here.</p>
      </div>
    </Layout>
  );
}

// ── Categories Page ───────────────────────────────────────────────────────────
function CategoriesPage() {
  return (
    <CrudPage
      title="🏷️ Categories"
      fetchFn={async () => { const d = await api.get('/categories'); return d.categories || []; }}
      columns={['Icon', 'Name', 'Color', 'Actions']}
      renderRow={c => (
        <tr key={c._id}>
          <td style={{ fontSize: '1.5rem' }}>{c.icon}</td>
          <td style={{ fontWeight: 700 }}>{c.name}</td>
          <td><span style={{ display: 'inline-block', width: 16, height: 16, borderRadius: 4, background: c.color, marginRight: 6 }} />{c.color}</td>
          <td><button className="btn btn-sm btn-outline">Edit</button></td>
        </tr>
      )}
    />
  );
}

// ── Login Page ────────────────────────────────────────────────────────────────
function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <h1>🌍 SmartTour</h1>
          <p>Administration Panel</p>
        </div>
        {error && <div style={{ background: '#FEE2E2', color: '#DC2626', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>⚠️ {error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@smarttour.com" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
            {loading ? '🔄 Signing in...' : '🔐 Sign In to Admin'}
          </button>
        </form>
        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>SmartTour Admin Panel • Authorized Access Only</p>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Protected><DashboardPage /></Protected>} />
          <Route path="/places" element={<Protected><PlacesPage /></Protected>} />
          <Route path="/hotels" element={<Protected><HotelsPage /></Protected>} />
          <Route path="/restaurants" element={<Protected><RestaurantsPage /></Protected>} />
          <Route path="/categories" element={<Protected><CategoriesPage /></Protected>} />
          <Route path="/users" element={<Protected><UsersPage /></Protected>} />
          <Route path="/bookings" element={<Protected><BookingsPage /></Protected>} />
          <Route path="/trips" element={<Protected><TripsPage /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
