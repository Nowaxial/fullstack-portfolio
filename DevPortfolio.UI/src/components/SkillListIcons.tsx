import { useEffect, useState } from 'react';
import { Box, Title, Text, SimpleGrid, Group, Stack, Tooltip, useComputedColorScheme } from '@mantine/core';
import { Code2 } from 'lucide-react';
import {
    siReact, siTypescript, siHtml5, siAstro, siGit, siGithub, siDocker, siMantine
} from 'simple-icons';

interface Skill {
    id: number;
    name: string;
    category: string;

}

const createSimpleIcon = (icon: any) => ({ size = 32, color, className, style }: any) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill={color || `#${icon.hex}`} className={className} style={style}>
        <path d={icon.path} />
    </svg>
);

const skillMapping: Record<string, { icon?: string, component?: any, color: string }> = {
    'c#': { icon: 'devicon-csharp-plain', color: '#9B4F96' },
    '.net': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    '.net 10': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'asp.net core web api': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'asp.net': { icon: 'devicon-dotnetcore-plain', color: '#512BD4' },
    'entity framework core': { icon: 'devicon-entityframeworkcore-plain', color: '#9370DB' },
    'entity framework': { icon: 'devicon-entityframeworkcore-plain', color: '#68217A' },
    'sql server': { icon: 'devicon-microsoftsqlserver-plain', color: '#CC2927' },
    'postgresql': { icon: 'devicon-postgresql-plain', color: '#336791' },
    'react': { component: createSimpleIcon(siReact), color: `#${siReact.hex}` },
    'typescript': { component: createSimpleIcon(siTypescript), color: `#${siTypescript.hex}` },
    'astro': { component: createSimpleIcon(siAstro), color: `#${siAstro.hex}` },
    'mantine ui': { component: createSimpleIcon(siMantine), color: `#${siMantine.hex}` },
    'mantine': { component: createSimpleIcon(siMantine), color: `#${siMantine.hex}` },
    'html5': { component: createSimpleIcon(siHtml5), color: `#${siHtml5.hex}` },
    'css3': { icon: 'devicon-css3-plain', color: '#1572B6' },
    'css3 (modern)': { icon: 'devicon-css3-plain', color: '#1572B6' },
    'modern': { icon: 'devicon-css3-plain', color: '#1572B6' },
    'git': { component: createSimpleIcon(siGit), color: `#${siGit.hex}` },
    'github': { component: createSimpleIcon(siGithub), color: '#ffffff' },
    'docker': { component: createSimpleIcon(siDocker), color: `#${siDocker.hex}` },
    'azure': { icon: 'devicon-azure-plain', color: '#007FFF' },
    'devops': { icon: 'devicon-azure-plain', color: '#007FFF' },
    'html': { component: createSimpleIcon(siHtml5), color: `#${siHtml5.hex}` },
    'css': { icon: 'devicon-css3-plain', color: '#1572B6' },
    'web api': { icon: 'devicon-dot-net-plain', color: '#512BD4' },
    'core': { icon: 'devicon-dot-net-plain', color: '#512BD4' }
};

const SkillIcon = ({ skillName, size = 32 }: { skillName: string, size?: number }) => {
    const colorScheme = useComputedColorScheme('dark');
    const normalizedName = skillName.toLowerCase().trim();
    const mapping = skillMapping[normalizedName] ||
        Object.entries(skillMapping).find(([key]) => normalizedName.includes(key))?.[1] ||
        { icon: 'devicon-devicon-plain', color: '#e0e0e0' };

    const { component: IconComponent, icon } = mapping;
    let { color } = mapping;

    // Special case for GitHub icon - change to black in light mode
    if (normalizedName === 'github' && colorScheme === 'light') {
        color = '#000000';
    }

    return IconComponent ? (
        <IconComponent size={size} color={color} className="skill-icon" style={{ transition: 'all 0.3s ease', opacity: 0.8 }} />
    ) : (
        <i className={`${icon} skill-icon`} style={{ fontSize: `${size}px`, color, transition: 'all 0.3s ease', opacity: 0.8 }} />
    );
};

const ScrollingSkills = ({ skills, category, delay }: { skills: { name: string }[], category: string, delay: number }) => (
    <Box style={{ position: 'relative', overflow: 'hidden', height: '70px' }}>
        <Box
            style={{
                display: 'flex',
                gap: '1rem',
                animation: `scroll-${category.toLowerCase()} 20s linear infinite`,
                animationDelay: `${delay}s`
            }}
        >
            {Array.from({ length: Math.max(8, skills.length * 2) }, (_, i) => {
                const skill = skills[i % skills.length];
                return (
                    <Tooltip key={`${category}-${skill.name}-${i}`} label={skill.name} color="dark" withArrow>
                        <Box style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', flexShrink: 0 }}>
                            <SkillIcon skillName={skill.name} />
                        </Box>
                    </Tooltip>
                );
            })}
        </Box>
    </Box>
);

const StaticSkills = ({ categorySkills }: { categorySkills: Skill[] }) => (
    <SimpleGrid cols={{ base: 4, sm: 5, md: 6 }} spacing="xs">
        {categorySkills.flatMap(skill =>
            skill.name.split('/').map(s => s.trim()).map((partName, index) => (
                <Tooltip key={`${skill.id}-${index}`} label={partName} color="dark" withArrow>
                    <Box
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', aspectRatio: '1/1', transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', cursor: 'default' }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px) scale(1.2)';
                            const iconEl = e.currentTarget.querySelector('.skill-icon') as HTMLElement;
                            if (iconEl) {
                                iconEl.style.filter = `drop-shadow(0 0 15px ${skillMapping[partName.toLowerCase()]?.color || '#e0e0e0'})`;
                                iconEl.style.opacity = '1';
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            const iconEl = e.currentTarget.querySelector('.skill-icon') as HTMLElement;
                            if (iconEl) {
                                iconEl.style.filter = 'none';
                                iconEl.style.opacity = '0.8';
                            }
                        }}
                    >
                        <SkillIcon skillName={partName} size={28} />
                    </Box>
                </Tooltip>
            ))
        )}
    </SimpleGrid>
);

export default function SkillListIcons() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch('https://localhost:7181/api/skills')
            .then(res => res.ok ? res.json() : Promise.reject(`API Error: ${res.statusText}`))
            .then(data => Array.isArray(data) ? setSkills(data) : console.error("Skills data is not an array:", data))
            .catch(err => setError(err.message || 'Kunde inte hämta data'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Box className="bf-card" p="xl"><Text>Laddar färdigheter...</Text></Box>;
    if (error) return <Box className="bf-card" p="xl" c="red"><Text>Fel: {error}</Text></Box>;
    if (skills.length === 0) return null;

    const categories = Array.from(new Set(skills.map(s => s.category)));

    return (
        <Box className="bf-card" style={{ padding: '1rem', height: '800px', display: 'flex', flexDirection: 'column' }}>
            <Group mb="1rem" justify="space-between" align="center">
                <Title order={2} style={{ fontSize: '1.25rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Skills</Title>
                <Code2 color="var(--accent-color)" size={20} aria-label="Färdigheter" />
            </Group>

            <Box style={{ flex: 1, overflow: 'hidden' }}>
                <Stack gap="0.5rem">
                    {categories.map((cat, categoryIndex) => {
                        const categorySkills = skills.filter(s => s.category === cat);
                        const skillParts = categorySkills.flatMap(skill =>
                            skill.name.split('/').map(s => ({
                                name: s.trim(),
                            }))
                        );
                        const shouldScroll = skillParts.length > 4;

                        return (
                            <Box key={cat}>
                                <Text fw={700} mb="xs" size="xs" style={{ letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--accent-color)', opacity: 0.9 }}>
                                    {cat}
                                </Text>
                                {shouldScroll ?
                                    <ScrollingSkills skills={skillParts} category={cat} delay={categoryIndex * 2} /> :
                                    <StaticSkills categorySkills={categorySkills} />
                                }
                            </Box>
                        );
                    })}
                </Stack>
            </Box>

            <style>{`
                @keyframes scroll-backend {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-80px * ${skills.filter(s => s.category === 'Backend').flatMap(skill => skill.name.split('/')).length} - 1rem * ${skills.filter(s => s.category === 'Backend').flatMap(skill => skill.name.split('/')).length})); }
                }
                @keyframes scroll-frontend {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-80px * ${skills.filter(s => s.category === 'Frontend').flatMap(skill => skill.name.split('/')).length} - 1rem * ${skills.filter(s => s.category === 'Frontend').flatMap(skill => skill.name.split('/')).length})); }
                }
                @keyframes scroll-tools {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-80px * ${skills.filter(s => s.category === 'Tools').flatMap(skill => skill.name.split('/')).length} - 1rem * ${skills.filter(s => s.category === 'Tools').flatMap(skill => skill.name.split('/')).length})); }
                }
            `}</style>
        </Box>
    );
}