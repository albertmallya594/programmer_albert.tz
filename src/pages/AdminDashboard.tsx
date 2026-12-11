import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminSession, clearAdminSession, isAdminAuthenticated } from '../utils/adminAuth';
import styles from './AdminDashboard.module.css';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin');
      return;
    }

    const { user: userData } = getAdminSession();
    if (userData) {
      setUser(userData);
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    clearAdminSession();
    navigate('/admin');
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <h2>Admin Panel</h2>
        </div>

        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.active : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'services' ? styles.active : ''}`}
            onClick={() => setActiveTab('services')}
          >
            Services
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'portfolio' ? styles.active : ''}`}
            onClick={() => setActiveTab('portfolio')}
          >
            Portfolio
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'messages' ? styles.active : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            Messages
          </button>
          <button
            className={`${styles.navItem} ${activeTab === 'settings' ? styles.active : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className={styles.main}>
        <div className={styles.header}>
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          <div className={styles.userInfo}>
            <span>{user?.name}</span>
            <div className={styles.avatar}>{user?.name?.charAt(0)}</div>
          </div>
        </div>

        <div className={styles.content}>
          {activeTab === 'dashboard' && (
            <div className={styles.section}>
              <h2>Welcome to Admin Dashboard</h2>
              <p>Logged in as: {user?.email}</p>
              <p style={{ color: '#999', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                Role: {user?.role}
              </p>
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <h3>Total Services</h3>
                  <p className={styles.statNumber}>6</p>
                </div>
                <div className={styles.statCard}>
                  <h3>Portfolio Items</h3>
                  <p className={styles.statNumber}>3</p>
                </div>
                <div className={styles.statCard}>
                  <h3>Messages</h3>
                  <p className={styles.statNumber}>0</p>
                </div>
                <div className={styles.statCard}>
                  <h3>Website Views</h3>
                  <p className={styles.statNumber}>---</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className={styles.section}>
              <h2>Manage Services</h2>
              <p>Add, edit, or remove services from your portfolio.</p>
              <div className={styles.itemList}>
                <div className={styles.item}>Web Development</div>
                <div className={styles.item}>UI/UX Design</div>
                <div className={styles.item}>Mobile Apps</div>
                <div className={styles.item}>Performance Optimization</div>
                <div className={styles.item}>Consulting</div>
                <div className={styles.item}>Support & Maintenance</div>
              </div>
              <button className={styles.btnPrimary}>Add New Service</button>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className={styles.section}>
              <h2>Manage Portfolio</h2>
              <p>Showcase your best work and projects.</p>
              <div className={styles.itemList}>
                <div className={styles.item}>E-Commerce Platform</div>
                <div className={styles.item}>SaaS Dashboard</div>
                <div className={styles.item}>Mobile App</div>
              </div>
              <button className={styles.btnPrimary}>Add Project</button>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className={styles.section}>
              <h2>Contact Messages</h2>
              <p>View and manage messages from your contact form.</p>
              <p style={{ color: '#999', marginTop: '1rem' }}>No messages yet.</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className={styles.section}>
              <h2>Settings</h2>
              <div className={styles.settingsForm}>
                <div className={styles.formGroup}>
                  <label>Name</label>
                  <input type="text" value={user?.name || ''} readOnly />
                </div>
                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input type="email" value={user?.email || ''} readOnly />
                </div>
                <div className={styles.formGroup}>
                  <label>Role</label>
                  <input type="text" value={user?.role || ''} readOnly />
                </div>
                <button className={styles.btnSecondary}>Change Password</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
