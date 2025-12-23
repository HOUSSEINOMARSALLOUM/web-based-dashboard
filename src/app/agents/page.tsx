"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import styles from "./page.module.css";
import { Plus, MoreHorizontal, Bot } from 'lucide-react';

interface Agent {
    id: string;
    name: string;
    model: string;
    status: 'active' | 'idle' | 'error';
    created_at: string;
}

export default function AgentsPage() {
    const [agents, setAgents] = useState<Agent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAgents() {
            try {
                const res = await fetch('/api/agents');
                const json = await res.json();
                if (json.success) {
                    setAgents(json.data);
                }
            } catch (error) {
                console.error("Failed to fetch agents", error);
            } finally {
                setLoading(false);
            }
        }
        fetchAgents();
    }, []);

    return (
        <div className={styles.container}>
            <Sidebar />
            <main className={styles.mainContent}>
                <Topbar />
                <div className={styles.content}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>Agents</h1>
                        <Link href="/agents/create" className={styles.createButton}>
                            <Plus size={18} />
                            <span>New Agent</span>
                        </Link>
                    </header>

                    {loading ? (
                        <div style={{ color: 'var(--color-text-muted)', textAlign: 'center', marginTop: 40 }}>Loading agents...</div>
                    ) : (
                        <div className={styles.grid}>
                            {agents.map((agent) => (
                                <div key={agent.id} className={styles.agentCard}>
                                    <div className={styles.agentHeader}>
                                        <div style={{ display: 'flex', gap: 12 }}>
                                            <div style={{
                                                width: 40, height: 40,
                                                background: 'var(--color-surface-hover)',
                                                borderRadius: 'var(--radius-md)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                                            }}>
                                                <Bot size={20} color="var(--color-primary)" />
                                            </div>
                                            <div>
                                                <div className={styles.agentName}>{agent.name}</div>
                                                <div className={styles.agentModel}>{agent.model}</div>
                                            </div>
                                        </div>
                                        <span className={`${styles.statusBadge} ${agent.status === 'active' ? styles.statusActive : styles.statusIdle}`}>
                                            {agent.status}
                                        </span>
                                    </div>

                                    <div className={styles.cardFooter}>
                                        <span className={styles.lastActive}>Created: {new Date(agent.created_at).toLocaleDateString()}</span>
                                        <button className={styles.actionButton}>
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
