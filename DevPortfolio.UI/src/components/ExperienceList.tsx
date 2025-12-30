import React, { useEffect, useState } from 'react';
import { Box, Title, Text, Stack, Badge, Group } from '@mantine/core';
import { Briefcase } from 'lucide-react';

interface Experience {
    id: number;
    company: string;
    position: string;
    duration: string;
    description: string;
    techStack?: string;
    location?: string;
}

export default function ExperienceList() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('https://localhost:7181/api/experience');
                if (!res.ok) throw new Error('Kunde inte hämta erfarenhet');
                const data = await res.json();
                if (Array.isArray(data)) {
                    setExperiences(data);
                } else {
                    console.error("Experience data is not an array:", data);
                }
            } catch (err) {
                console.error("Fetch experiences error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar erfarenhet...</Text></Box>;
    if (experiences.length === 0) return null;

    return (
        <Box
            className="bf-card"
            style={{
                padding: '2rem',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }}
        >
            <Group mb="2.5rem" justify="space-between" align="center">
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
                    maxHeight: '450px',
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
                    gap="2.5rem"
                    className="marquee-vertical"
                    style={{
                        animation: `scroll-vertical ${experiences.length * 8}s linear infinite`,
                    }}
                >
                    {/* Render the list twice for seamless loop */}
                    {[...experiences, ...experiences].map((exp, index) => (
                        <Box key={`${exp.id}-${index}`}>
                            <Group align="flex-start" wrap="nowrap" gap="xl">
                                <Box style={{ paddingTop: '5px' }}>
                                    <Text size="sm" fw={700} c="dimmed" style={{ whiteSpace: 'nowrap', minWidth: '100px', opacity: 0.6 }}>
                                        {exp.duration}
                                    </Text>
                                </Box>

                                <Box style={{ flex: 1 }}>
                                    <Text fw={800} size="xl" mb="4px" style={{ lineHeight: 1.2 }}>
                                        {exp.position}
                                    </Text>
                                    <Text fw={700} size="md" style={{ color: 'var(--accent-color)' }} mb="sm">
                                        {exp.company}
                                    </Text>
                                    <Text size="sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                        {exp.description}
                                    </Text>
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
