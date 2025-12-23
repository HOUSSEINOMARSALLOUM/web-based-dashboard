import styles from './Card.module.css';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CardProps {
    title: string;
    value: string;
    trend?: number; // percentage
    trendLabel?: string;
    icon?: React.ReactNode;
}

export default function Card({ title, value, trend, trendLabel, icon }: CardProps) {
    const isPositive = trend && trend > 0;

    return (
        <div className={styles.card}>
            <div className={styles.title}>
                {title}
                {icon && <span style={{ opacity: 0.7 }}>{icon}</span>}
            </div>
            <div className={styles.value}>{value}</div>
            {trend !== undefined && (
                <div className={`${styles.trend} ${isPositive ? styles.trendUp : styles.trendDown}`}>
                    {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    <span>{Math.abs(trend)}%</span>
                    <span style={{ color: 'var(--color-text-muted)', marginLeft: 4 }}>{trendLabel}</span>
                </div>
            )}
        </div>
    );
}
