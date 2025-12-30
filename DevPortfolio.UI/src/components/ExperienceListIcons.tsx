import React, { useEffect, useState } from 'react';
import { Box, Title, Text, Stack, Group, Avatar, ThemeIcon } from '@mantine/core';
import { Briefcase, Building2 } from 'lucide-react';

interface Experience {
    id: number;
    company: string;
    position: string;
    duration: string;
    description: string;
    techStack?: string;
    location?: string;
    iconUrl?: string; // Prepared for future use
}

export default function ExperienceListIcons() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Check if API is running
                const res = await fetch('https://localhost:7181/api/experience');
                if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setExperiences(data);
                } else {
                    console.error("Experience data is not an array:", data);
                }
            } catch (err: any) {
                console.error("Fetch experiences error:", err);
                setError(err.message || 'Kunde inte ladda datan');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar erfarenhet...</Text></Box>;
    if (error) return <Box className="bf-card" p="xl" c="red"><Text>Fel: {error}</Text><Text size="xs">Kontrollera att Backenden (API) är igång på port 7181.</Text></Box>;
    if (experiences.length === 0) return null;

    return (
        <Box
            className="bf-card"
            style={{
                padding: '2rem',
                height: 'auto',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                minHeight: 'auto'
            }}
        >
            <Group mb="1.5rem" justify="space-between" align="center">
                <Title order={2} style={{ fontSize: '1.25rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Arbetslivserfarenhet
                </Title>
                <Briefcase color="var(--accent-color)" size={20} />
            </Group>

            <Box
                style={{
                    flex: 1,
                    position: 'relative',
                    overflow: 'hidden',
                    maxHeight: '400px',
                }}
                onMouseEnter={(e) => {
                    const child = e.currentTarget.querySelector('.marquee-vertical') as HTMLElement;
                    if (child) child.style.animationPlayState = 'paused';
                }}
                onMouseLeave={(e) => {
                    const child = e.currentTarget.querySelector('.marquee-vertical') as HTMLElement;
                    if (child) child.style.animationPlayState = 'running';
                }}
            >
                <Stack
                    gap={0}
                    className="marquee-vertical"
                    style={{
                        animation: `scroll-vertical ${experiences.length * 7}s linear infinite`,
                        transform: 'translate3d(0, 0, 0)',
                        backfaceVisibility: 'hidden',
                        perspective: '1000px'
                    }}
                >
                    {/* Render the list twice for seamless loop */}
                    {[...experiences, ...experiences].map((exp, index) => (
                        <Box
                            key={`${exp.id}-${index}`}
                            mb="1.5rem"
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid var(--border-color)',
                                transition: 'background-color 0.2s',
                                transform: 'translate3d(0, 0, 0)', // Hardware acceleration per item
                            }}
                        >
                            <Group wrap="nowrap" align="center">
                                {/* Icon Section */}
                                <ThemeIcon
                                    size={48}
                                    radius="md"
                                    variant="light"
                                    color="orange"
                                    style={{ flexShrink: 0 }}
                                >
                                    <Building2 size={24} />
                                </ThemeIcon>

                                {/* details Section */}
                                <Box style={{ flex: 1 }}>
                                    <Group justify="space-between" align="flex-start" wrap="nowrap">
                                        <Box>
                                            <Text fw={700} size="md" style={{ color: '#fff', lineHeight: 1.2 }}>
                                                {exp.company}
                                            </Text>
                                            <Text size="sm" style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
                                                {exp.position}
                                            </Text>
                                        </Box>

                                        <Text
                                            size="xs"
                                            fw={600}
                                            style={{
                                                color: 'var(--accent-color)',
                                                whiteSpace: 'nowrap',
                                                backgroundColor: 'rgba(252, 163, 17, 0.1)',
                                                padding: '4px 8px',
                                                borderRadius: '4px'
                                            }}
                                        >
                                            {exp.duration}
                                        </Text>
                                    </Group>
                                </Box>
                            </Group>
                        </Box>
                    ))}
                </Stack>
            </Box>

            <style>{`
                @keyframes scroll-vertical {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(-50%); }
                }
                .marquee-vertical {
                    will-change: transform;
                }
            `}</style>
        </Box>
    );
}
