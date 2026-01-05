import React, { useEffect, useState } from 'react';
import { Box, Title, Text, Group, Avatar, Stack } from '@mantine/core';
import { Quote, Linkedin } from 'lucide-react';

interface Recommendation {
    id: number;
    name: string;
    position: string;
    company: string;
    text: string;
    profileImage?: string;
    profileUrl?: string;
}

export default function LinkedInRecommendations() {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/data/recommendations.json');
                if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setRecommendations(data);
                } else {
                    console.error("Recommendations data is not an array:", data);
                }
            } catch (err: any) {
                console.error("Fetch recommendations error:", err);
                setError(err.message || 'Kunde inte ladda rekommendationer');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar rekommendationer...</Text></Box>;
    if (error) return <Box className="bf-card" p="xl" c="red"><Text>Fel: {error}</Text></Box>;
    if (recommendations.length === 0) return null;

    return (
        <Box
            className="bf-card"
            style={{
                padding: '2rem',
                height: 'auto',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }}
        >
            <Group mb="1.5rem" justify="space-between" align="center">
                <Title order={2} style={{ fontSize: '1.25rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    LinkedIn Rekommendationer
                </Title>
                <Linkedin color="var(--accent-color)" size={20} aria-label="LinkedIn rekommendationer" />
            </Group>

            {/* Horisontell scroll-container med samma kortstorlek */}
            <Box
                style={{
                    display: 'flex',
                    gap: '2rem',
                    overflowX: 'auto',
                    padding: '0.5rem 0',
                    // Ta bort dessa rader för att visa scroll
                    // msOverflowStyle: 'none',
                    // scrollbarWidth: 'none'
                }}
                className="recommendations-scroll"
            >
                {recommendations.map((rec) => (
                    <Box
                        key={rec.id}
                        style={{
                            // Samma storlek som ett kort i ett 2-kolumns grid
                            minWidth: 'calc(50% - 1rem)',
                            maxWidth: 'calc(50% - 1rem)',
                            padding: '1.5rem',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--border-color)',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <Quote
                            size={24}
                            color="var(--accent-color)"
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                opacity: 0.3
                            }}
                            aria-label="Citat"
                        />

                        <Group align="flex-start" wrap="nowrap" mb="md">
                            <Avatar
                                src={rec.profileImage}
                                size={50}
                                radius="md"
                                style={{ flexShrink: 0 }}
                            />
                            <Stack gap="xs" style={{ flex: 1 }}>
                                <Text
                                    fw={700}
                                    size="sm"
                                    style={{ color: 'var(--text-primary)' }}
                                    component={rec.profileUrl ? "a" : "div"}
                                    href={rec.profileUrl}
                                    target={rec.profileUrl ? "_blank" : undefined}
                                    rel={rec.profileUrl ? "noopener noreferrer" : undefined}
                                    td={rec.profileUrl ? "none" : undefined}
                                >
                                    {rec.name}
                                </Text>
                                <Text size="xs" style={{ color: 'var(--text-secondary)' }}>
                                    {rec.position} • {rec.company}
                                </Text>
                            </Stack>
                        </Group>

                        <Text
                            size="sm"
                            style={{
                                color: 'var(--text-secondary)',
                                lineHeight: 1.6,
                                fontStyle: 'italic',
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                                flex: 1
                            }}
                        >
                            "{rec.text}"
                        </Text>
                    </Box>
                ))}
            </Box>

            {/* Ta bort hela style-taggen för att visa scroll */}
        </Box>
    );
}