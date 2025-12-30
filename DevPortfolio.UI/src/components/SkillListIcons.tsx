import React, { useEffect, useState } from 'react';
import { Box, Title, Text, SimpleGrid, Group, Stack, Tooltip } from '@mantine/core';
import { Code2, Terminal } from 'lucide-react';

interface Skill {
    id: number;
    name: string;
    category: string;
    proficiency: number;
}

// Mapping for DevIcons and Brand Colors
// Keys should be lowercase for matching
const skillMapping: Record<string, { icon: string, color: string }> = {
    // Backend / .NET
    'c#': { icon: 'devicon-csharp-plain', color: '#9B4F96' },
    'csharp': { icon: 'devicon-csharp-plain', color: '#9B4F96' },
    '.net': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'dotnet': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'sql': { icon: 'devicon-microsoftsqlserver-plain', color: '#CC2927' }, // Catch-all for SQL
    'entity': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'azure': { icon: 'devicon-azure-plain', color: '#007FFF' },

    // Frontend
    'react': { icon: 'devicon-react-original', color: '#61DAFB' },
    'redux': { icon: 'devicon-redux-original', color: '#764ABC' },
    'next': { icon: 'devicon-nextjs-original', color: '#000000' },
    'typescript': { icon: 'devicon-typescript-plain', color: '#3178C6' },
    'ts': { icon: 'devicon-typescript-plain', color: '#3178C6' },
    'javascript': { icon: 'devicon-javascript-plain', color: '#F7DF1E' },
    'js': { icon: 'devicon-javascript-plain', color: '#F7DF1E' },
    'html': { icon: 'devicon-html5-plain', color: '#E34F26' },
    'css': { icon: 'devicon-css3-plain', color: '#1572B6' },
    'sass': { icon: 'devicon-sass-original', color: '#CC6699' },
    'tailwind': { icon: 'devicon-tailwindcss-plain', color: '#38B2AC' },
    'bootstrap': { icon: 'devicon-bootstrap-plain', color: '#7952B3' },
    'mantine': { icon: 'devicon-react-original', color: '#339AF0' },
    'astro': { icon: 'devicon-astro-plain', color: '#FF5D01' },

    // Tools
    'git': { icon: 'devicon-git-plain', color: '#F05032' },
    'github': { icon: 'devicon-github-original', color: '#181717' },
    'docker': { icon: 'devicon-docker-plain', color: '#2496ED' },
    'kubernetes': { icon: 'devicon-kubernetes-plain', color: '#326CE5' },
    'k8s': { icon: 'devicon-kubernetes-plain', color: '#326CE5' },
    'linux': { icon: 'devicon-linux-plain', color: '#FCC624' },
    'powershell': { icon: 'devicon-powershell-plain', color: '#5391FE' },
    'bash': { icon: 'devicon-bash-plain', color: '#4EAA25' },

    // AI / Other
    'python': { icon: 'devicon-python-plain', color: '#3776AB' },
    'openai': { icon: 'devicon-openai-plain', color: '#412991' },
    'figma': { icon: 'devicon-figma-plain', color: '#F24E1E' }
};

export default function SkillListIcons() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('https://localhost:7181/api/skills');
                if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setSkills(data);
                } else {
                    console.error("Skills data is not an array:", data);
                }
            } catch (err: any) {
                console.error("Fetch skills error:", err);
                setError(err.message || 'Kunde inte hämta data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar färdigheter...</Text></Box>;
    if (error) return <Box className="bf-card" p="xl" c="red"><Text>Fel: {error}</Text></Box>;
    if (skills.length === 0) return null;

    const categories = Array.from(new Set(skills.map(s => s.category)));

    const getSkillStyle = (skillName: string) => {
        const normalizedName = skillName.toLowerCase().trim();

        // 1. Exact match attempt
        if (skillMapping[normalizedName]) {
            return skillMapping[normalizedName];
        }

        // 2. Fuzzy match: Check if skillName contains any key (prioritize longer keys)
        // e.g. "React JS" contains "react"
        const keys = Object.keys(skillMapping).sort((a, b) => b.length - a.length);
        const match = keys.find(key => normalizedName.includes(key));

        if (match) {
            return skillMapping[match];
        }

        // 3. Fallback
        return { icon: 'devicon-devicon-plain', color: '#e0e0e0' };
    };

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

            <Stack gap="2.5rem">
                {categories.map(cat => (
                    <Box key={cat}>
                        <Text fw={700} mb="lg" size="xs" style={{ letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent-color)', opacity: 0.9 }}>
                            {cat}
                        </Text>
                        <SimpleGrid cols={{ base: 3, sm: 4, md: 4 }} spacing="lg">
                            {skills.filter(s => s.category === cat).map(skill => {
                                const { icon, color } = getSkillStyle(skill.name);

                                return (
                                    <Tooltip key={skill.id} label={`${skill.name} (${skill.proficiency}%)`} color="dark" withArrow>
                                        <Box
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                padding: '16px',
                                                borderRadius: '16px',
                                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                                border: '1px solid var(--border-color)',
                                                aspectRatio: '1/1',
                                                transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                                cursor: 'default'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = `${color}15`; // 15 = hex opacity (~8%)
                                                e.currentTarget.style.borderColor = color;
                                                e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                                                e.currentTarget.style.boxShadow = `0 10px 20px -5px ${color}40`;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                                                e.currentTarget.style.borderColor = 'var(--border-color)';
                                                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                                e.currentTarget.style.boxShadow = 'none';
                                            }}
                                        >
                                            <i className={icon} style={{ fontSize: '2.5rem', color: color, marginBottom: '8px' }}></i>
                                            <Text size="xs" fw={600} style={{ textAlign: 'center', lineHeight: 1.2 }}>{skill.name}</Text>
                                        </Box>
                                    </Tooltip>
                                );
                            })}
                        </SimpleGrid>
                    </Box>
                ))}
            </Stack>
        </Box>
    );
}
