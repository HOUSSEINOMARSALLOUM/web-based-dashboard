"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Card from "@/components/Card";
import { Users, Zap, MessageSquare, Activity } from 'lucide-react';

interface Stats {
  total_interactions: number;
  active_sessions: number;
  average_response_time: number;
  uptime: string;
}

export default function Home() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/analytics');
        const json = await res.json();
        if (json.success) {
          setStats(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch analytics", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className={styles.container}>
      <Sidebar />
      <main className={styles.mainContent}>
        <Topbar />
        <div className={styles.content}>

          <section>
            <h2 className={styles.sectionTitle}>Overview</h2>
            <div className={styles.grid}>
              <Card
                title="Active Agents"
                value={loading ? "..." : "12"}
                trend={15}
                trendLabel="vs last month"
                icon={<Zap size={18} />}
              />
              <Card
                title="Total Interactions"
                value={stats ? stats.total_interactions.toLocaleString() : "..."}
                trend={8.2}
                trendLabel="vs last week"
                icon={<MessageSquare size={18} />}
              />
              <Card
                title="Active Sessions"
                value={stats ? stats.active_sessions.toString() : "..."}
                trend={-2.4}
                trendLabel="vs yesterday"
                icon={<Users size={18} />}
              />
              <Card
                title="Avg Response Time"
                value={stats ? `${stats.average_response_time}ms` : "..."}
                trend={5.1}
                trendLabel="improvement"
                icon={<Activity size={18} />}
              />
            </div>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Real-time Performance</h2>
            <div className={styles.chartPlaceholder}>
              {/* Placeholder for a chart library like Recharts */}
              <div style={{ textAlign: 'center' }}>
                <Activity size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
                <p>Live Request Volume Graph</p>
                <small style={{ opacity: 0.5 }}>Waiting for data stream...</small>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
