"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import styles from "./page.module.css";
import { ArrowLeft } from 'lucide-react';

export default function CreateAgentPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        model: 'gpt-4',
        description: '',
        instructions: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/agents', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push('/agents');
            }
        } catch (error) {
            console.error('Failed to create agent', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-background)' }}>
            <Sidebar />
            <main style={{ flex: 1, marginLeft: 260, display: 'flex', flexDirection: 'column' }}>
                <Topbar />
                <div style={{ padding: 'var(--spacing-lg)' }}>

                    <div className={styles.formContainer}>
                        <Link href="/agents" className={styles.backLink}>
                            <ArrowLeft size={16} />
                            Back to Agents
                        </Link>

                        <h1 style={{ marginBottom: 'var(--spacing-lg)', fontSize: '1.5rem' }}>Create New Agent</h1>

                        <div className={styles.card}>
                            <form onSubmit={handleSubmit}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Agent Name</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="e.g. CustomerSupportBot"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Base Model</label>
                                    <select
                                        className={styles.select}
                                        value={formData.model}
                                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                                    >
                                        <option value="gpt-4">GPT-4</option>
                                        <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                                        <option value="claude-3-opus">Claude 3 Opus</option>
                                        <option value="claude-3-sonnet">Claude 3 Sonnet</option>
                                    </select>
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Description</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="Short description of the agent's purpose"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label className={styles.label}>System Instructions</label>
                                    <textarea
                                        className={styles.textarea}
                                        placeholder="You are a helpful assistant..."
                                        value={formData.instructions}
                                        onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                                    />
                                </div>

                                <div className={styles.actions}>
                                    <Link href="/agents" className={styles.cancelButton}>
                                        Cancel
                                    </Link>
                                    <button type="submit" className={styles.submitButton} disabled={loading}>
                                        {loading ? 'Creating...' : 'Create Agent'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
