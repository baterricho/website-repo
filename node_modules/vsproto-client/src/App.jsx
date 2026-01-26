import React, { useEffect, useMemo, useRef, useState } from 'react';

const ROUTES = new Set([
  'login',
  'dashboard',
  'registry',
  'baptism',
  'marriage',
  'marriage_details',
  'forms'
]);

const BRAND_SHORT = 'BASTA SIMBAHAN TO';
const BRAND_LONG = 'THE ROMAN CATHOLIC CHURCH\nESPOUSAL OF MARY AND JOSEPH MISSION STATION';

const SIDEBAR_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'dashboard', route: 'dashboard' },
  { key: 'registry', label: 'Registry Books', icon: 'registry', route: 'registry' },
  { key: 'baptism', label: 'Baptisms', icon: 'baptism', route: 'baptism' },
  { key: 'marriage', label: 'Marriages', icon: 'marriage', route: 'marriage' },
  { key: 'forms', label: 'Forms', icon: 'forms', route: 'forms' },
  { key: 'intentions', label: 'Mass Intentions', icon: 'intentions', route: null, disabled: true },
  { key: 'settings', label: 'Settings', icon: 'settings', route: null, disabled: true }
];

const buildSidebarItems = (activeKey) => SIDEBAR_ITEMS.map((item) => ({
  ...item,
  active: item.key === activeKey
}));

const getRouteFromHash = () => {
  const hash = window.location.hash.replace('#', '');
  return ROUTES.has(hash) ? hash : 'login';
};

const useHashRoute = () => {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    const handler = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = (next) => {
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return [route, navigate];
};

const iconBase = (children, size, className) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={['icon', className].filter(Boolean).join(' ')}
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const ICONS = {
  dashboard: (size, className) => iconBase(
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </>,
    size,
    className
  ),
  registry: (size, className) => iconBase(
    <>
      <path d="M4 19a2 2 0 0 1 2-2h12" />
      <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
      <path d="M8 7h6" />
    </>,
    size,
    className
  ),
  baptism: (size, className) => iconBase(
    <path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z" />,
    size,
    className
  ),
  marriage: (size, className) => iconBase(
    <>
      <circle cx="9" cy="15" r="4" />
      <circle cx="15" cy="9" r="4" />
    </>,
    size,
    className
  ),
  forms: (size, className) => iconBase(
    <>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>,
    size,
    className
  ),
  intentions: (size, className) => iconBase(
    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" />,
    size,
    className
  ),
  settings: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 0 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 0 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 0 1 0 4h-.2a1 1 0 0 0-.9.6z" />
    </>,
    size,
    className
  ),
  logout: (size, className) => iconBase(
    <>
      <path d="M15 12H4" />
      <path d="M10 7l-5 5 5 5" />
      <path d="M20 5h-3a2 2 0 0 0-2 2v1" />
      <path d="M15 16v1a2 2 0 0 0 2 2h3" />
    </>,
    size,
    className
  ),
  communion: (size, className) => iconBase(
    <>
      <path d="M8 3h8v2a4 4 0 0 1-8 0V3z" />
      <path d="M12 9v5" />
      <path d="M9 20h6" />
      <path d="M10 14h4" />
    </>,
    size,
    className
  ),
  confirmation: (size, className) => iconBase(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M8 12l4 9 4-9" />
    </>,
    size,
    className
  ),
  burial: (size, className) => iconBase(
    <>
      <path d="M12 3v18" />
      <path d="M8 7h8" />
    </>,
    size,
    className
  ),
  church: (size, className) => iconBase(
    <>
      <path d="M12 3v6" />
      <path d="M9 6h6" />
      <path d="M5 10l7-4 7 4v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M10 21v-5a2 2 0 0 1 4 0v5" />
    </>,
    size,
    className
  ),
  seal: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 3v4" />
      <path d="M12 17v4" />
      <path d="M3 12h4" />
      <path d="M17 12h4" />
    </>,
    size,
    className
  ),
  check: (size, className) => iconBase(
    <path d="M5 13l4 4 10-10" />,
    size,
    className
  ),
  pending: (size, className) => iconBase(
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </>,
    size,
    className
  ),
  print: (size, className) => iconBase(
    <>
      <path d="M7 9V3h10v6" />
      <rect x="6" y="13" width="12" height="8" rx="1" />
      <path d="M6 12H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1" />
    </>,
    size,
    className
  ),
  edit: (size, className) => iconBase(
    <>
      <path d="M12 20h9" />
      <path d="M16 3l5 5-12 12-5 1 1-5z" />
    </>,
    size,
    className
  )
};

const Icon = ({ name, size = 18, className }) => {
  const render = ICONS[name];
  return render ? render(size, className) : null;
};

const App = () => {
  const [route, navigate] = useHashRoute();

  if (route === 'login') return <LoginPage onLogin={() => navigate('dashboard')} />;
  if (route === 'dashboard') return <DashboardPage onNavigate={navigate} />;
  if (route === 'registry') return <RegistryPage onNavigate={navigate} />;
  if (route === 'baptism') return <BaptismPage onNavigate={navigate} />;
  if (route === 'marriage') return <MarriagePage onNavigate={navigate} />;
  if (route === 'marriage_details') return <MarriageDetailsPage onNavigate={navigate} />;
  if (route === 'forms') return <FormsPage onNavigate={navigate} />;

  return <LoginPage onLogin={() => navigate('dashboard')} />;
};

const LoginPage = ({ onLogin }) => {
  const [submitting, setSubmitting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    timeoutRef.current = setTimeout(() => {
      onLogin();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="page login-page">
      <div className="background-cross">+</div>
      <div className="login-card">
        <div className="login-card-header">
          <div className="church-icon"><Icon name="church" size={40} /></div>
          <div className="system-name">THE ROMAN CATHOLIC CHURCH
ESPOUSAL OF MARY AND JOSEPH MISSION STATION</div>
          <div className="parish-subtitle">CHURCH</div>
        </div>

        <div className="login-card-body">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Registry ID / Email</label>
              <input type="text" placeholder="Enter your parish ID" required />
            </div>

            <div className="input-group">
              <label>Access Key</label>
              <input type="password" placeholder="********" required />
            </div>

            <button type="submit" className="btn-enter" disabled={submitting}>
              {submitting ? 'Accessing Registry...' : 'Enter Parish Registry'}
            </button>
          </form>
          <div className="card-footer" />
        </div>
      </div>
    </div>
  );
};

const Sidebar = ({ brand, items, onLogout, onNavigate }) => {
  const brandText = typeof brand === 'string' ? brand : '';
  const brandLines = brandText.split('\n').filter(Boolean);
  const isMultiLine = brandLines.length > 1;
  const handleItemClick = (event, item) => {
    event.preventDefault();
    if (item.disabled || !item.route) return;
    if (onNavigate) onNavigate(item.route);
  };

  return (
    <div className="sidebar">
      <div className={`brand ${isMultiLine ? 'multi-line' : ''}`}>
        <h2>
          {brandLines.map((line, index) => (
            <span key={index} className="brand-line">{line}</span>
          ))}
        </h2>
      </div>
      <div className="menu">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`menu-item ${item.active ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
            onClick={(event) => handleItemClick(event, item)}
            disabled={Boolean(item.disabled)}
            aria-disabled={item.disabled ? 'true' : 'false'}
          >
            <span className="menu-icon">
              {item.icon ? <Icon name={item.icon} /> : null}
            </span>
            {item.label}
          </button>
        ))}
      </div>
      {onLogout && (
        <div className="sidebar-footer">
          <button type="button" className="menu-item logout-btn" onClick={onLogout}>
            <span className="menu-icon">
              <Icon name="logout" />
            </span>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};
const DashboardPage = ({ onNavigate }) => {
  const [season, setSeason] = useState('');
  const [searchValue, setSearchValue] = useState('Juan Dela Cruz');

  const seasonText = useMemo(() => {
    if (season === 'lent-season') return 'Season of Lent';
    if (season === 'easter-season') return 'Season of Easter';
    if (season === 'red-season') return 'Feast of Martyrs';
    return 'Ordinary Time';
  }, [season]);

  return (
    <div className={`page page-shell dashboard-page ${season}`}>
      <Sidebar
        brand={BRAND_SHORT}
        items={buildSidebarItems('dashboard')}
        onNavigate={onNavigate}
        onLogout={() => onNavigate('login')}
      />

      <div className="main-content">
        <div className="header">
          <div>
            <h1 className="dashboard-title">Parish Dashboard</h1>
            <p className="dashboard-subtitle">Welcome, Fr. Jose. Today is Friday of the 3rd Week.</p>
          </div>
          <div className="liturgical-badge">
            <span id="season-text">{seasonText}</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">12</div>
            <div className="stat-label">Baptisms Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4</div>
            <div className="stat-label">Weddings (This Month)</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">?8,500</div>
            <div className="stat-label">Stipends (Today)</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">1,240</div>
            <div className="stat-label">Total Families</div>
          </div>
        </div>

        <div className="search-section">
          <h3 className="section-title">Sacramental Lookup</h3>
          <div className="search-bar">
            <input
              type="text"
              className="search-input"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search Parishioner Name..."
            />
            <button className="search-btn">Search Records</button>
          </div>

          <h4 className="section-subtitle">Spiritual Journey Timeline</h4>

          <div className="timeline-container">
            <div className="timeline-line" />
            <div className="timeline-nodes">
              <div className="node completed">
                <span className="node-icon"><Icon name="baptism" size={20} /></span>
                <span className="node-name">Baptism</span>
                <span className="node-date">Jan 12, 1995</span>
              </div>

              <div className="node completed">
                <span className="node-icon"><Icon name="communion" size={20} /></span>
                <span className="node-name">First Communion</span>
                <span className="node-date">Apr 04, 2003</span>
              </div>

              <div className="node dashed">
                <span className="node-icon"><Icon name="confirmation" size={20} /></span>
                <span className="node-name">Confirmation</span>
                <span className="node-date">-- Missing --</span>
              </div>

              <button className="node link" onClick={() => onNavigate('marriage_details')}>
                <span className="node-icon"><Icon name="marriage" size={20} /></span>
                <span className="node-name">Matrimony</span>
                <span className="node-date">--</span>
              </button>

              <div className="node">
                <span className="node-icon"><Icon name="burial" size={20} /></span>
                <span className="node-name">Burial</span>
                <span className="node-date">--</span>
              </div>
            </div>
          </div>
          <p className="alert-text">* Alert: Confirmation record missing. Required before Marriage.</p>
        </div>
      </div>

      <div className="theme-switcher">
        Change Liturgical Season:
        <br />
        <button className="theme-btn" style={{ background: '#27ae60' }} onClick={() => setSeason('')} title="Ordinary Time" />
        <button className="theme-btn" style={{ background: '#8e44ad' }} onClick={() => setSeason('lent-season')} title="Lent" />
        <button className="theme-btn" style={{ background: '#f1c40f' }} onClick={() => setSeason('easter-season')} title="Easter" />
        <button className="theme-btn" style={{ background: '#c0392b' }} onClick={() => setSeason('red-season')} title="Martyrs" />
      </div>
    </div>
  );
};
const baptismData = [
  {
    ref: 'Bk 104 / Pg 12 / Ln 1',
    date: 'Jan 12, 1995',
    name: 'Juan Dela Cruz',
    parents: 'Pedro & Maria Cruz<br><small>Rev. Fr. Santos</small>',
    note: 'Married to Juana Santos (2020) at Manila Cathedral.',
    status: 'valid'
  },
  {
    ref: 'Bk 104 / Pg 12 / Ln 2',
    date: 'Jan 14, 1995',
    name: 'Ana Reyes',
    parents: 'Jose & Clara Reyes<br><small>Rev. Fr. Santos</small>',
    note: 'Confirmed (2010).',
    status: 'valid'
  },
  {
    ref: 'Bk 104 / Pg 13 / Ln 1',
    date: 'Feb 02, 1995',
    name: 'Roberto Lim',
    parents: 'Chuan & Lee Lim<br><small>Rev. Fr. Gomez</small>',
    note: '',
    status: 'void'
  }
];

const marriageData = [
  {
    ref: 'Bk 88 / Pg 05 / Ln 1',
    date: 'Jun 10, 2023',
    name: 'Miguel Tan & Sarah Lee',
    parents: 'Witnesses: Mr. Go & Mrs. Sy<br><small>Rev. Fr. Ruiz</small>',
    note: 'Validation of Civil Marriage (2018).',
    status: 'valid'
  }
];

const RegistryPage = ({ onNavigate }) => {
  const [openBook, setOpenBook] = useState(null);

  const tableData = useMemo(() => {
    if (openBook === 'Baptism') return baptismData;
    if (openBook === 'Marriage') return marriageData;
    return [];
  }, [openBook]);

  return (
    <div className="page page-shell registry-page">
      <Sidebar
        brand={BRAND_SHORT}
        items={buildSidebarItems('registry')}
        onNavigate={onNavigate}
        onLogout={() => onNavigate('login')}
      />

      <div className="main-content">
        <div className="header">
          <div>
            <h1 className="page-title" id="main-title">
              {openBook ? `Liber ${openBook} (Open View)` : 'Canonical Archives'}
            </h1>
            <p className="header-subtext">Select a registry book to view records.</p>
          </div>
          <button className="btn-action btn-gold">+ New Inscription</button>
        </div>

        {!openBook && (
          <div className="bookshelf-grid" id="bookshelf">
            <div className="book-card" onClick={() => setOpenBook('Baptism')}>
              <div className="book-spine spine-baptism"><Icon name="baptism" size={42} /></div>
              <div className="book-details">
                <div className="book-title">Liber Baptismorum</div>
                <div className="book-subtitle">Book of Baptisms</div>
                <div className="book-meta">Vol. 104 (2023-2024)</div>
              </div>
              <div className="book-overlay">OPEN LEDGER</div>
            </div>

            <div className="book-card" onClick={() => setOpenBook('Confirmation')}>
              <div className="book-spine spine-confirmation"><Icon name="confirmation" size={42} /></div>
              <div className="book-details">
                <div className="book-title">Liber Confirmatorum</div>
                <div className="book-subtitle">Book of Confirmations</div>
                <div className="book-meta">Vol. 42 (2020-2024)</div>
              </div>
              <div className="book-overlay">OPEN LEDGER</div>
            </div>

            <div className="book-card" onClick={() => setOpenBook('Marriage')}>
              <div className="book-spine spine-marriage"><Icon name="marriage" size={42} /></div>
              <div className="book-details">
                <div className="book-title">Liber Matrimoniorum</div>
                <div className="book-subtitle">Book of Marriages</div>
                <div className="book-meta">Vol. 88 (2021-2024)</div>
              </div>
              <div className="book-overlay">OPEN LEDGER</div>
            </div>

            <div className="book-card" onClick={() => setOpenBook('Death')}>
              <div className="book-spine spine-death"><Icon name="burial" size={42} /></div>
              <div className="book-details">
                <div className="book-title">Liber Defunctorum</div>
                <div className="book-subtitle">Book of Deaths</div>
                <div className="book-meta">Vol. 65 (2018-2024)</div>
              </div>
              <div className="book-overlay">OPEN LEDGER</div>
            </div>
          </div>
        )}

        {openBook && (
          <div className="registry-view" id="registry-table-view">
            <div className="registry-toolbar">
              <button className="back-btn" onClick={() => setOpenBook(null)}>? Back to Bookshelf</button>
              <div className="toolbar-actions">
                <input type="text" placeholder="Search Book No. / Name..." />
                <button className="btn-action">Filter Year</button>
              </div>
            </div>

            <table className="registry-table">
              <thead>
                <tr>
                  <th width="10%">Ref (Bk/Pg/Ln)</th>
                  <th width="15%">Date</th>
                  <th width="20%">Name (Nomen)</th>
                  <th width="20%">Parents / Minister</th>
                  <th width="25%">Adnotatio (Marginal Notes)</th>
                  <th width="10%">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tableData.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-row">No records found in this volume.</td>
                  </tr>
                ) : (
                  tableData.map((row) => (
                    <tr key={row.ref}>
                      <td>
                        <strong>{row.ref}</strong>
                        <br />
                        <span className={`tag ${row.status === 'valid' ? 'tag-valid' : 'tag-void'}`}>{row.status}</span>
                      </td>
                      <td>{row.date}</td>
                      <td><strong>{row.name}</strong></td>
                      <td className="parents-cell" dangerouslySetInnerHTML={{ __html: row.parents }} />
                      <td className="adnotatio-col">
                        {row.note || <span className="note-muted">No annotations</span>}
                      </td>
                      <td>
                        <button className="btn-action">
                          <Icon name="print" size={14} className="btn-icon" />
                          Print Cert
                        </button>
                        <button className="btn-action">
                          <Icon name="edit" size={14} className="btn-icon" />
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
const baptismQueue = [
  {
    id: 1,
    name: 'Baby James Reid',
    schedule: 'Sched: Sun, Oct 15 @ 10:00 AM',
    status: 'pending',
    badge: 'Pre-Jordan?'
  },
  {
    id: 2,
    name: 'Maria Clara De Los Santos',
    schedule: 'Sched: Sun, Oct 15 @ 11:30 AM',
    status: 'ready',
    badge: 'Ready'
  },
  {
    id: 3,
    name: 'John Paul Doe',
    schedule: 'Sched: Sat, Oct 21 @ 09:00 AM',
    status: 'pending',
    badge: 'Docs Missing'
  }
];

const BaptismPage = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState(1);
  const [childName, setChildName] = useState('James Reid');
  const [dob, setDob] = useState('2023-05-10');
  const [seminarChecked, setSeminarChecked] = useState(false);
  const [seminarAlert, setSeminarAlert] = useState(false);

  const handleSelectApplicant = (id) => {
    setActiveId(id);
    if (id === 1) setChildName('Baby James Reid');
    if (id === 2) setChildName('Maria Clara De Los Santos');
    if (id === 3) setChildName('John Paul Doe');
  };

  const handleSave = () => {
    if (!seminarChecked) {
      setSeminarAlert(true);
      window.alert(
        'CANONICAL ERROR:\n\nParents have not attended the Pre-Jordan Seminar.\n\nYou cannot inscribe this record until the seminar is completed.'
      );
      return;
    }
    setSeminarAlert(false);

    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age -= 1;
    }

    if (age >= 7) {
      const proceed = window.confirm(
        "ALERT: Child is over 7 years old.\n\nCanon Law requires 'Rite of Christian Initiation for Children' (RCIC) catechesis, not just infant baptism.\n\nDo you want to proceed anyway?"
      );
      if (!proceed) return;
    }

    window.alert('SUCCESS: Record Inscribed into the Book of Baptism.\n\nRedirecting to Registry...');
  };

  const handleNewApplication = () => {
    setActiveId(null);
    setChildName('');
    setDob('');
    setSeminarChecked(false);
    setSeminarAlert(false);
  };

  return (
    <div className="page page-shell baptism-page">
      <Sidebar
        brand={BRAND_LONG}
        items={buildSidebarItems('baptism')}
        onNavigate={onNavigate}
        onLogout={() => onNavigate('login')}
      />

      <div className="main-content">
        <div className="header">
          <div>
            <h1 className="page-title">Sacrament of Baptism</h1>
            <p className="header-subtext">Inscriptio et Administratio (Registration & Administration)</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={handleNewApplication}>+ New Inquiry</button>
          </div>
        </div>

        <div className="workflow-container">
          <div className="queue-card">
            <div className="queue-header">
              <span>Upcoming Schedule</span>
              <span className="queue-subtitle">This Week</span>
            </div>

            {baptismQueue.map((item) => (
              <div
                key={item.id}
                className={`queue-item ${activeId === item.id ? 'active' : ''}`}
                onClick={() => handleSelectApplicant(item.id)}
              >
                <div className="q-name">{item.name}</div>
                <div className="q-date">{item.schedule}</div>
                <span className={`status-badge status-${item.status}`}>{item.badge}</span>
              </div>
            ))}
          </div>

          <div className="form-card">
            <h3 className="form-title">Candidate Information</h3>

            <div className="form-section-title">I. The Child (Infans)</div>
            <div className="form-grid">
              <div className="input-group">
                <label>Full Name of Child</label>
                <input type="text" value={childName} onChange={(event) => setChildName(event.target.value)} />
              </div>
              <div className="input-group">
                <label>Date of Birth</label>
                <input type="date" value={dob} onChange={(event) => setDob(event.target.value)} />
              </div>
              <div className="input-group">
                <label>Place of Birth</label>
                <input type="text" defaultValue="Makati Med" />
              </div>
              <div className="input-group">
                <label>Legitimacy (Civil Status)</label>
                <select defaultValue="Legitimate">
                  <option>Legitimate</option>
                  <option>Natural (Illegitimate)</option>
                  <option>Adopted</option>
                </select>
              </div>
            </div>

            <div className="form-section-title">II. The Parents (Parentes)</div>
            <div className="form-grid">
              <div className="input-group">
                <label>Father's Name</label>
                <input type="text" defaultValue="Robert Reid" />
              </div>
              <div className="input-group">
                <label>Mother's Maiden Name</label>
                <input type="text" defaultValue="Marcelina Dasig" />
              </div>
              <div className="input-group span-two">
                <label>Parents' Residence</label>
                <input type="text" defaultValue="Brgy. Poblacion, Makati City" />
              </div>
            </div>

            <div className="form-section-title">III. Canonical Requirements</div>
            <div className="canon-check">
              <div className="checklist-item">
                <input type="checkbox" id="chk-birthcert" defaultChecked />
                <label>Birth Certificate (PSA) Submitted</label>
              </div>
              <div className={`checklist-item ${seminarAlert ? 'alert' : ''}`}>
                <input
                  type="checkbox"
                  id="chk-seminar"
                  checked={seminarChecked}
                  onChange={(event) => setSeminarChecked(event.target.checked)}
                />
                <label className="required">Pre-Jordan Seminar Attended (Required)</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="chk-permission" disabled />
                <label>Permission from Parish Priest (If Non-Parishioner)</label>
              </div>
            </div>

            <div className="form-section-title">IV. Sponsors (Patrini)</div>
            <div className="input-group">
              <textarea
                rows="3"
                defaultValue={`1. Juan Cruz (Catholic)\n2. Maria Santos (Catholic)`}
              />
              <small className="helper-text">Enter names of Godparents. Canon Law requires at least one active Catholic.</small>
            </div>

            <div className="action-bar">
              <button className="btn btn-print" onClick={() => window.alert('Generating PDF Certificate...')}>
                <Icon name="print" size={16} className="btn-icon" />
                Print Certificate
              </button>
              <button className="btn btn-primary" onClick={handleSave}>Inscribe in Registry</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const MarriagePage = ({ onNavigate }) => {
  const [groomReligion, setGroomReligion] = useState('catholic');
  const [brideReligion, setBrideReligion] = useState('catholic');
  const [bannsChecked, setBannsChecked] = useState(false);
  const [preCanaChecked, setPreCanaChecked] = useState(false);
  const [showBannsAlert, setShowBannsAlert] = useState(false);

  const disparity = groomReligion !== 'catholic' || brideReligion !== 'catholic';

  const validateMarriage = () => {
    if (!bannsChecked) {
      setShowBannsAlert(true);
      window.alert(
        'CANONICAL STOP:\n\nPlease confirm that Marriage Banns have been posted for 3 consecutive Sundays.'
      );
      return;
    }
    setShowBannsAlert(false);
    window.alert('RECORD SEALED: \n\nInvestigation complete. Generating Marriage Contract...');
  };

  return (
    <div className="page page-shell marriage-page">
      <Sidebar
        brand={BRAND_LONG}
        items={buildSidebarItems('marriage')}
        onNavigate={onNavigate}
        onLogout={() => onNavigate('login')}
      />

      <div className="main-content">
        <div className="header">
          <div>
            <h1 className="page-title">Holy Matrimony</h1>
            <p className="header-subtext">Canonical Investigation & Nuptial Registry</p>
          </div>
          <button className="btn btn-gold">+ New Application</button>
        </div>

        <div className="workflow-container">
          <div className="queue-card">
            <div className="queue-title">Pending Nuptials</div>
            <div className="couple-item active" onClick={() => onNavigate('marriage_details')}>
              <div className="couple-names">Miguel Tan & Sarah Lee</div>
              <div className="wedding-date">Dec 18, 2023 (Pending Banns)</div>
            </div>
            <div className="couple-item">
              <div className="couple-names">Roberto Gomez & Julia Sy</div>
              <div className="wedding-date">Jan 05, 2024 (Interview)</div>
            </div>
          </div>

          <div className="dossier-card">
            <h3 className="dossier-title">I. The Contracting Parties</h3>

            <div className="couple-comparison-grid">
              <div className="groom-column">
                <div className="section-header">
                  <span>The Groom (Sponsus)</span>
                </div>
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue="Miguel Andreas Tan" />
                </div>
                <div className="input-group">
                  <label>Religion</label>
                  <select value={groomReligion} onChange={(event) => setGroomReligion(event.target.value)}>
                    <option value="catholic">Roman Catholic</option>
                    <option value="mixed">Non-Catholic Christian</option>
                    <option value="disparity">Non-Baptized</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Civil Status</label>
                  <select defaultValue="Single">
                    <option>Single</option>
                    <option>Widower (Upload Death Cert)</option>
                    <option>Annulled (Upload Decree)</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Parish of Baptism</label>
                  <input type="text" defaultValue="San Agustin Church" placeholder="Search Parish..." />
                </div>
              </div>

              <div className="vertical-divider" />

              <div className="bride-column">
                <div className="section-header">
                  <span>The Bride (Sponsa)</span>
                </div>
                <div className="input-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue="Sarah Marie Lee" />
                </div>
                <div className="input-group">
                  <label>Religion</label>
                  <select value={brideReligion} onChange={(event) => setBrideReligion(event.target.value)}>
                    <option value="catholic">Roman Catholic</option>
                    <option value="mixed">Non-Catholic Christian</option>
                    <option value="disparity">Non-Baptized</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Civil Status</label>
                  <select defaultValue="Single">
                    <option>Single</option>
                    <option>Widow (Upload Death Cert)</option>
                    <option>Annulled (Upload Decree)</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Parish of Baptism</label>
                  <input type="text" defaultValue="Manila Cathedral" placeholder="Search Parish..." />
                </div>
              </div>
            </div>

            <div className="requirements-section">
              <div className="section-header no-border">
                <span>Canonical Impediment Check (Canon 1055-1165)</span>
              </div>

              <div className="requirements-grid">
                <div>
                  <div className="status-toggle">
                    <input type="checkbox" checked disabled />
                    <label>Baptismal Certificates (Newly Issued)</label>
                  </div>
                  <div className="status-toggle">
                    <input type="checkbox" checked />
                    <label>Confirmation Certificates</label>
                  </div>
                </div>
                <div>
                  <div className="status-toggle">
                    <input
                      type="checkbox"
                      checked={bannsChecked}
                      onChange={(event) => setBannsChecked(event.target.checked)}
                    />
                    <label>Marriage Banns Posted (3 Sundays)</label>
                  </div>
                  <div className="status-toggle">
                    <input
                      type="checkbox"
                      checked={preCanaChecked}
                      onChange={(event) => setPreCanaChecked(event.target.checked)}
                    />
                    <label>Pre-Cana Seminar Completed</label>
                  </div>
                </div>
              </div>

              {disparity && (
                <div id="disparity-warning" className="alert-box">
                  <strong className="alert-title">IMPEDIMENT ALERT: Mixed Marriage / Disparity of Cult</strong>
                  <p className="alert-text-small">
                    The system detects that one party is not Catholic. You must obtain a <strong>Dispensation</strong> from the Bishop before proceeding.
                  </p>
                  <button className="btn-outline">Generate Dispensation Letter</button>
                </div>
              )}

              {showBannsAlert && (
                <div id="banns-alert" className="alert-box warning">
                  <strong className="alert-title gold">ACTION REQUIRED: Marriage Banns</strong>
                  <p className="alert-text-small">
                    You cannot seal this record until the 3-week publication period is complete.
                  </p>
                </div>
              )}
            </div>

            <div className="action-row">
              <button className="btn btn-outline">
                <Icon name="print" size={16} className="btn-icon" />
                Print Banns
              </button>
              <button className="btn btn-gold" onClick={validateMarriage}>Verify & Seal Record</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const MarriageDetailsPage = ({ onNavigate }) => (
  <div className="page page-shell marriage-detail-page">
    <Sidebar
      brand={BRAND_LONG}
      items={buildSidebarItems('marriage')}
      onNavigate={onNavigate}
      onLogout={() => onNavigate('login')}
    />

    <div className="main-content">
      <a href="#marriage" className="btn-back">? Back to Marriage Queue</a>

      <div className="dossier-header">
        <div className="couple-title">
          <h1>Miguel Tan & Sarah Lee</h1>
          <div className="couple-meta">Reference No: MAT-2023-084 - Date of Marriage: <strong>December 18, 2023</strong></div>
        </div>
        <div className="status-badge">
          <span>Valid & Inscribed</span>
        </div>
      </div>

      <div className="dossier-grid">
        <div className="left-col">
          <div className="card">
            <div className="card-header">
              <span>Sacramental Registry Data</span>
              <button className="btn btn-edit">
                <Icon name="edit" size={16} className="btn-icon" />
                Edit Record
              </button>
            </div>
            <div className="card-body">
              <div className="detail-row">
                <div><span className="label">Officiating Minister</span><br />Rev. Fr. Jose Santos</div>
                <div><span className="label">Time</span><br />10:00 AM</div>
              </div>
              <div className="detail-row">
                <div><span className="label">Place of Marriage</span><br />Parish of the Holy Sacrifice</div>
                <div><span className="label">Marriage License No.</span><br />Civil-8829102 (LCR Manila)</div>
              </div>
              <div className="detail-row">
                <div><span className="label">Book Reference</span><br />Book 88 / Page 05 / Line 1</div>
                <div><span className="label">Stipend Status</span><br />Paid (OR #10293)</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">The Spouses (Sponsus et Sponsa)</div>
            <div className="card-body">
              <div className="spouse-grid">
                <div>
                  <h4 className="spouse-title">The Groom</h4>
                  <div className="detail-row"><span className="label">Name:</span> <span className="value">Miguel Andreas Tan</span></div>
                  <div className="detail-row"><span className="label">Age:</span> <span className="value">28 yrs old</span></div>
                  <div className="detail-row"><span className="label">Religion:</span> <span className="value">Roman Catholic</span></div>
                  <div className="detail-row"><span className="label">Status:</span> <span className="value">Single</span></div>
                  <div className="detail-row">
                    <span className="label">Baptism:</span><br />
                    <span className="value">San Agustin Church (1995)</span>
                  </div>
                </div>

                <div className="divider" />

                <div>
                  <h4 className="spouse-title">The Bride</h4>
                  <div className="detail-row"><span className="label">Name:</span> <span className="value">Sarah Marie Lee</span></div>
                  <div className="detail-row"><span className="label">Age:</span> <span className="value">27 yrs old</span></div>
                  <div className="detail-row"><span className="label">Religion:</span> <span className="value">Roman Catholic</span></div>
                  <div className="detail-row"><span className="label">Status:</span> <span className="value">Single</span></div>
                  <div className="detail-row">
                    <span className="label">Baptism:</span><br />
                    <span className="value">Manila Cathedral (1996)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="right-col">
          <div className="card adnotatio">
            <div className="card-header">
              <span>Adnotatio Tracker</span>
              <span className="card-tag">Canon 535</span>
            </div>
            <div className="card-body">
              <p className="muted-text">
                Status of notification sent to the Baptismal Parishes of the spouses.
              </p>

              <div className="adnotatio-tracker">
                <strong className="tracker-title">Groom's Parish (San Agustin)</strong>
                <div className="tracker-step step-success">
                  <span className="step-icon"><Icon name="check" size={14} /></span> Sent Notice (Dec 19, 2023)
                </div>
                <div className="tracker-step step-success">
                  <span className="step-icon"><Icon name="pending" size={14} /></span> Acknowledged (Dec 22, 2023)
                </div>

                <hr />

                <strong className="tracker-title">Bride's Parish (Manila Cath.)</strong>
                <div className="tracker-step step-success">
                  <span className="step-icon"><Icon name="check" size={14} /></span> Sent Notice (Dec 19, 2023)
                </div>
                <div className="tracker-step step-pending">
                  <span className="step-icon"><Icon name="pending" size={14} /></span> <strong>Waiting for Reply...</strong>
                </div>
                <button className="btn resend">Resend Notification</button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">Witnesses (Testes)</div>
            <div className="card-body">
              <ul className="witness-list">
                <li className="witness-item">
                  <span>1. Hon. Juan Ponce</span>
                  <span className="witness-role">Godfather</span>
                </li>
                <li className="witness-item">
                  <span>2. Mrs. Imelda Marcos</span>
                  <span className="witness-role">Godmother</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <button className="btn btn-print full">
                <Icon name="print" size={16} className="btn-icon" />
                Print Marriage Contract
              </button>
              <button className="btn btn-print outline full">
                <Icon name="print" size={16} className="btn-icon" />
                Print Canonical Certificate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const formOptions = [
  { value: 'funeral', label: 'Funeral Service Memorandum' },
  { value: 'confirmation', label: 'Confirmation Application' },
  { value: 'communion', label: 'First Communion Memorandum' },
  { value: 'baptism', label: 'Baptism Application' },
  { value: 'request', label: 'Request Slip' }
];

const FormsPage = ({ onNavigate }) => {
  const [selectedForm, setSelectedForm] = useState('funeral');
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="page page-shell forms-page">
      <Sidebar
        brand={BRAND_LONG}
        items={buildSidebarItems('forms')}
        onNavigate={onNavigate}
        onLogout={() => onNavigate('login')}
      />

      <div className="main-content">
        <div className="header">
          <div>
            <h1 className="page-title">Printable Forms</h1>
            <p className="header-subtext">Choose a form, edit the fields, then print.</p>
          </div>
          <div className="header-actions forms-actions no-print">
            <select value={selectedForm} onChange={(event) => setSelectedForm(event.target.value)}>
              {formOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <button className="btn btn-print" onClick={() => window.print()}>
              <Icon name="print" size={16} className="btn-icon" />
              Print Form
            </button>
            <button className="btn btn-outline" onClick={() => setResetKey((value) => value + 1)}>Clear Fields</button>
          </div>
        </div>

        <div className="form-wrapper">
          <div className="form-sheet print-area" key={resetKey}>
            {selectedForm === 'funeral' && <FuneralForm />}
            {selectedForm === 'confirmation' && <ConfirmationForm />}
            {selectedForm === 'communion' && <FirstCommunionForm />}
            {selectedForm === 'baptism' && <BaptismForm />}
            {selectedForm === 'request' && <RequestSlipForm />}
          </div>
        </div>
      </div>
    </div>
  );
};

const FormHeader = ({ title, note }) => (
  <div className="form-header">
    <div className="form-logo"><Icon name="church" size={28} /></div>
    <div className="form-header-text">
      <div className="form-church">THE ROMAN CATHOLIC CHURCH</div>
      <div className="form-parish-name">ESPOUSAL OF MARY AND JOSEPH MISSION STATION</div>
      <div className="form-location">CANIMANGO, CULION, PALAWAN</div>
      <div className="form-title">{title}</div>
    </div>
    <div className="form-seal"><Icon name="seal" size={28} /></div>
    {note && <div className="form-note">{note}</div>}
  </div>
);

const FuneralForm = () => (
  <div className="form-page">
    <FormHeader title="FUNERAL SERVICE MEMORANDUM" note="*Note: Please write in CAPITAL LETTERS" />
    <table className="form-table">
      <tbody>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Parish</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Vicariate</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">PERSONAL INFORMATION</th>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of the Deceased (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Sex (Please Check)</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Male</label>
              <label><input type="checkbox" /> Female</label>
            </div>
          </td>
          <td>
            <div className="cell-label">Age</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Date of Death (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="3">
            <div className="cell-label">Official cause of death (as stated in the medical report)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Date of Interment (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Place of Interment</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Civil Status</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Single</label>
              <label><input type="checkbox" /> Married</label>
              <label><input type="checkbox" /> Widow/Widower</label>
            </div>
          </td>
          <td>
            <div className="cell-label">Address of the Deceased</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">FAMILY INFORMATION</th>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Father's Name (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Maiden Name (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Spouse's Name (Maiden name if female)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Father's Birthplace</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Birthplace</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Spouse's Birthplace</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Father's Current Address</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Current Address</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Spouse's Current Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Father's Religion</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Religion</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Spouse's Religion</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Has the deceased received anointing for the sick?</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Yes</label>
              <label><input type="checkbox" /> No</label>
            </div>
          </td>
          <td>
            <div className="cell-label">PWPN-AP (Apostles of Prayer) who prayed the novena</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Type of interment service</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Funeral Blessing</label>
              <label><input type="checkbox" /> Funeral Mass</label>
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">NAME OF THE MINISTER</th>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="minister-lines">
              <div><span>(MLK) Bro</span><input className="line-input" /></div>
              <div><span>(Deacon) Rev</span><input className="line-input" /></div>
              <div><span>(Priest) Rev. Fr</span><input className="line-input" /></div>
            </div>
          </td>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="cell-label">Signature over full name of the secretary</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Date signed</div>
            <input className="cell-input" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

const ConfirmationForm = () => (
  <div className="form-page">
    <FormHeader title="DATA SHEET / APPLICATION FOR CONFIRMATION" />
    <table className="form-table">
      <tbody>
        <tr>
          <td>
            <div className="cell-label">Parish</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Vicariate</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Date of Confirmation (Year / Month / Day)</div>
            <div className="inline-inputs">
              <input className="cell-input" placeholder="Year" />
              <input className="cell-input" placeholder="Month" />
              <input className="cell-input" placeholder="Day" />
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">PARISH REQUIREMENTS</th>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="checkbox-row">
              <label><input type="checkbox" /> Baptismal Certificate</label>
              <label><input type="checkbox" /> First Communion Certificate</label>
              <label><input type="checkbox" /> Seminar on</label>
              <input className="cell-input narrow" placeholder="Date" />
              <input className="cell-input narrow" placeholder="Time" />
            </div>
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of the Child (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Sex (Please Check)</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Male</label>
              <label><input type="checkbox" /> Female</label>
            </div>
          </td>
          <td>
            <div className="cell-label">Age</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Date of Birth (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">City/Province where the child was born</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Parish where the child was born</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Parish where the child was baptized</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Address of the Church where the child was baptized</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Date of Baptism (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">PARENTS' MARITAL STATUS / LEGITIMACY (Please Check)</th>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="checkbox-row">
              <label><input type="checkbox" /> Catholic Church</label>
              <label><input type="checkbox" /> Civil</label>
              <label><input type="checkbox" /> Not Married</label>
              <label><input type="checkbox" /> Others</label>
              <input className="cell-input narrow" placeholder="Please specify" />
            </div>
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of Father (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Name of Mother (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Birthplace</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Birthplace</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Religion</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Religion</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Contact Number</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Contact Number</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of Principal Sponsor (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Name of Principal Sponsor (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="cell-label">Name of Minister</div>
            <input className="cell-input" defaultValue="Most. Rev. Broderick S. Pabillo D.D." />
          </td>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="cell-label">Name of person who provided the above information</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Signature</div>
            <input className="cell-input" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

const FirstCommunionForm = () => (
  <div className="form-page">
    <FormHeader title="FIRST COMMUNION MEMORANDUM" note="*Note: Please write in CAPITAL LETTERS" />
    <table className="form-table">
      <tbody>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Parish</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Vicariate</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="cell-label">Date of First Communicant (Year / Month / Day)</div>
            <div className="inline-inputs">
              <input className="cell-input" placeholder="Year" />
              <input className="cell-input" placeholder="Month" />
              <input className="cell-input" placeholder="Day" />
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">PERSONAL INFORMATION</th>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of the Communicant (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Sex (Please Check)</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Male</label>
              <label><input type="checkbox" /> Female</label>
            </div>
          </td>
          <td>
            <div className="cell-label">Age</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Date of Birth (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="3">
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="4">
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">BAPTISMAL INFORMATION</th>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Date of Baptism (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="3">
            <div className="cell-label">Name of the parish where the communicant was baptized</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Name of the Presiding Priest (Rev. Fr.)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="3">
            <div className="cell-label">Address of the parish where the communicant was baptized</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="4" className="section-header">PARENTAL INFORMATION</th>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Name (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Maiden Name (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Birthplace</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Birthplace</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Religion</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Religion</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Current Address</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Mother's Current Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Name of the Catechist who gave the Catechesis</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Pre-sacramental Seminar for 1st Communion</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Yes</label>
              <label><input type="checkbox" /> No</label>
            </div>
          </td>
          <td colSpan="2">
            <div className="cell-label">Name of the Catechist who gave the Interview</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="cell-label">Signature over full name of the Communicant</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Date signed</div>
            <input className="cell-input" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

const BaptismForm = () => (
  <div className="form-page">
    <FormHeader title="DATA SHEET / APPLICATION FORM FOR BAPTISM" />
    <table className="form-table">
      <tbody>
        <tr>
          <td>
            <div className="cell-label">Parish</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Vicariate</div>
            <input className="cell-input" defaultValue="Apostolic Vicariate of Taytay" />
          </td>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="cell-label">Date of Baptism (Year / Month / Day)</div>
            <div className="inline-inputs">
              <input className="cell-input" placeholder="Year" />
              <input className="cell-input" placeholder="Month" />
              <input className="cell-input" placeholder="Day" />
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan="3" className="section-header">PARISH REQUIREMENTS</th>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="checkbox-row">
              <label><input type="checkbox" /> 1. Birth Certificate</label>
              <label><input type="checkbox" /> 2. Parent's marriage contract</label>
              <label><input type="checkbox" /> 3. Promissory note to marry, if not married</label>
              <label><input type="checkbox" /> 4. Seminar on</label>
              <input className="cell-input narrow" placeholder="Date" />
              <input className="cell-input narrow" placeholder="Time" />
            </div>
          </td>
        </tr>
        <tr>
          <th colSpan="3" className="section-header">PERSONAL INFORMATION</th>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of child (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Date of Birth (Month/Day/Year)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Parents' Marital Status (Please check)</div>
            <div className="checkbox-row">
              <label><input type="checkbox" /> Catholic church</label>
              <label><input type="checkbox" /> Protestant church</label>
              <label><input type="checkbox" /> Aglipayan church</label>
              <label><input type="checkbox" /> Civil</label>
              <label><input type="checkbox" /> Not married</label>
              <label><input type="checkbox" /> Others</label>
            </div>
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Name of Father (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Name of Mother (First, Middle, Last)</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Birthplace</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Birthplace</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="2">
            <div className="cell-label">Father's Religion</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Mother's Religion</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td colSpan="3">
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Contact number</div>
            <input className="cell-input" />
          </td>
          <td colSpan="2">
            <div className="cell-label">Contact Person</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <th colSpan="3" className="section-header">PRINCIPAL SPONSORS</th>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Name of Principal Sponsor</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Name of Principal Sponsor</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Name of Minister</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Religion</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Religion</div>
            <input className="cell-input" />
          </td>
          <td rowSpan="3" className="other-sponsors">
            <div className="cell-label">OTHER SPONSORS</div>
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Name of Sponsor</th>
                  <th>Address</th>
                  <th>Religion</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2].map((row) => (
                  <tr key={row}>
                    <td><input className="cell-input" /></td>
                    <td><input className="cell-input" /></td>
                    <td><input className="cell-input" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Place of Birth</div>
            <input className="cell-input" />
          </td>
        </tr>
        <tr>
          <td>
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
          <td>
            <div className="cell-label">Address</div>
            <input className="cell-input" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

const RequestSlipForm = () => (
  <div className="form-page">
    <div className="request-slip">
      <div className="request-side">
        <div className="request-title">ESPOUSAL OF MARY AND JOSEPH MISSION STATION</div>
        <div className="request-subtitle">CANIMANGO, CULION, PALAWAN</div>
        <div className="request-fields">
          <label>Name<input className="cell-input" /></label>
          <label>Address<input className="cell-input" /></label>
          <label>Civil Status<input className="cell-input" /></label>
          <label>Household No.<input className="cell-input" /></label>
        </div>
        <div className="request-purpose">
          <div className="cell-label">Purpose</div>
          <label><input type="checkbox" /> Baptism</label>
          <label><input type="checkbox" /> Wedding</label>
          <label><input type="checkbox" /> Certificate</label>
        </div>
        <div className="request-dates">
          <label>Date of Baptism<input className="cell-input" /></label>
          <label>Date of Wedding<input className="cell-input" /></label>
        </div>
      </div>
      <div className="request-table">
        <table className="form-table">
          <thead>
            <tr>
              <th>Date (Sunday)</th>
              <th>Church / Chapel</th>
              <th>Minister's Signature</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <tr key={row}>
                <td><input className="cell-input" /></td>
                <td><input className="cell-input" /></td>
                <td><input className="cell-input" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default App;






