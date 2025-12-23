import styles from './Sidebar.module.css';
import { LayoutDashboard, Users, Activity, Settings, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <Zap size={24} color="var(--color-primary)" fill="var(--color-primary)" />
        <span>AgentCore</span>
      </div>
      
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.navItem} ${styles.navItemActive}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link href="/agents" className={styles.navItem}>
          <Users size={20} />
          <span>Agents</span>
        </Link>
        <Link href="/analytics" className={styles.navItem}>
          <Activity size={20} />
          <span>Analytics</span>
        </Link>
        <Link href="/settings" className={styles.navItem}>
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </nav>

      <div className={styles.footer}>
        <div className={styles.userProfile}>
          <div className={styles.avatar}>JD</div>
          <div style={{ fontSize: '0.9rem' }}>
            <div style={{ fontWeight: 600 }}>Jane Doe</div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
