import styles from './Topbar.module.css';
import { Bell, Search, HelpCircle } from 'lucide-react';

export default function Topbar() {
    return (
        <header className={styles.topbar}>
            <h1 className={styles.title}>Dashboard</h1>

            <div className={styles.actions}>
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: 10, color: 'var(--color-text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className={styles.search}
                        style={{ paddingLeft: 36 }}
                    />
                </div>

                <button className={styles.iconButton}>
                    <HelpCircle size={20} />
                </button>
                <button className={styles.iconButton}>
                    <Bell size={20} />
                </button>
            </div>
        </header>
    );
}
