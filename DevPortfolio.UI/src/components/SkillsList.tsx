import React, { useEffect, useState } from 'react';
import { Box, Title, Text, SimpleGrid, Progress, Stack, Group } from '@mantine/core';
import { Code2 } from 'lucide-react';

interface Skill {
    id: number;
    name: string;
    category: string;
    proficiency: number;
}

export default function SkillsList() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('https://localhost:7181/api/skills');
                if (!res.ok) throw new Error('Kunde inte hämta färdigheter');
                const data = await res.json();
                if (Array.isArray(data)) {
                    setSkills(data);
                } else {
                    console.error("Skills data is not an array:", data);
                }
            } catch (err) {
                console.error("Fetch skills error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar färdigheter...</Text></Box>;
    if (skills.length === 0) return null;

    const categories = Array.from(new Set(skills.map(s => s.category)));

    return (
        <Box
            className="bf-card"
            style={{
                padding: '2rem',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <Group mb="2rem" justify="space-between" align="center">
                <Title order={2} style={{ fontSize: '1.25rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Expertis
                </Title>
                <Code2 color="var(--accent-color)" size={20} />
            </Group>

            <Stack gap="2rem">
                {categories.map(cat => (
                    <Box key={cat}>
                        <Text fw={700} mb="lg" size="xs" style={{ letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent-color)', opacity: 0.9 }}>
                            {cat}
                        </Text>
                        <SimpleGrid cols={{ base: 2, sm: 3 }} spacing="md">
                            {skills.filter(s => s.category === cat).map(skill => (
                                <Box
                                    key={skill.id}
                                    style={{
                                        padding: '14px',
                                        borderRadius: '16px',
                                        backgroundColor: 'rgba(252, 163, 17, 0.03)',
                                        border: '1px solid var(--border-color)',
                                        textAlign: 'center',
                                        transition: 'all 0.3s ease',
                                        cursor: 'default'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = 'rgba(252, 163, 17, 0.1)';
                                        e.currentTarget.style.borderColor = 'var(--accent-color)';
                                        e.currentTarget.style.transform = 'translateY(-4px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'rgba(252, 163, 17, 0.03)';
                                        e.currentTarget.style.borderColor = 'var(--border-color)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <Text size="sm" fw={800} style={{ letterSpacing: '0.5px' }}>{skill.name}</Text>
                                    <Text size="xs" c="dimmed" fw={600}>{skill.proficiency}%</Text>
                                </Box>
                            ))}
                        </SimpleGrid>
                    </Box>
                ))}
            </Stack>
        </Box>
    );
}
