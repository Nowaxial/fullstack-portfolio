import React, { useState, useEffect } from 'react';
import { Card, Text, Badge, Group, SimpleGrid, Container, Title, Loader, Center, ActionIcon, Box, Stack } from '@mantine/core';

interface Project {
    id: number;
    title: string;
    description: string;
    techStack: string;
    githubUrl?: string;
    liveUrl?: string;
    previewImage?: string;
}

import { ExternalLink, ArrowUpRight } from 'lucide-react';

export default function ProjectList() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch('https://localhost:7181/api/projects');
                if (!response.ok) {
                    throw new Error('Kunde inte hämta projekt');
                }
                const data = await response.json();
                setProjects(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Ett oväntat fel uppstod');
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    if (loading) {
        return (
            <Center style={{ height: '200px' }}>
                <Loader color="orange" type="bars" />
            </Center>
        );
    }

    return (
        <>
            <Stack gap="xl">
                {projects.map((project) => (
                    <Card key={project.id} padding={0} radius="lg"
                        className="bf-card"
                        style={{
                            overflow: 'hidden',
                            border: 'none',
                            backgroundColor: 'transparent'
                        }}
                    >
                        {/* Project Preview Image with Overlay */}
                        <Box
                            style={{
                                width: '100%',
                                aspectRatio: '4/3',
                                borderRadius: 'var(--border-radius)',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                backgroundImage: `url(${project.previewImage || '/images/project-placeholder.png'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                position: 'relative',
                                overflow: 'hidden',
                                border: '1px solid var(--border-color)'
                            }}
                        >
                            {/* External Link Overlay (Top Right) */}
                            <Box
                                style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    zIndex: 2
                                }}
                            >
                                <ActionIcon
                                    component="a"
                                    href={project.liveUrl || project.githubUrl || '#'}
                                    target="_blank"
                                    size="lg"
                                    variant="filled"
                                    color="orange"
                                    radius="xl"
                                    aria-label={`Öppna projekt ${project.title}`}
                                    style={{
                                        color: '#14213D',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                        display: (project.liveUrl || project.githubUrl) ? 'flex' : 'none'
                                    }}
                                >
                                    <ArrowUpRight size={22} strokeWidth={2.5} aria-label="Öppna projekt" />
                                </ActionIcon>
                            </Box>

                            {/* Info Overlay (Bottom Left) */}
                            <Box
                                style={{
                                    position: 'absolute',
                                    bottom: '1.5rem',
                                    left: '1.5rem',
                                    zIndex: 2
                                }}
                            >
                                <Stack gap={8}>
                                    <Badge
                                        variant="filled"
                                        color="orange"
                                        size="lg"
                                        radius="md"
                                        style={{
                                            fontWeight: 800,
                                            textTransform: 'uppercase',
                                            color: '#14213D',
                                            height: '32px'
                                        }}
                                    >
                                        {project.techStack.split(',')[0].trim()}
                                    </Badge>
                                    <Title order={3} style={{
                                        fontSize: '1.5rem',
                                        color: 'white',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                                        fontWeight: 800
                                    }}>
                                        {project.title}
                                    </Title>
                                </Stack>
                            </Box>

                            {/* Dark gradient overlay for text readability */}
                            <Box
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '50%',
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                                    pointerEvents: 'none'
                                }}
                            />
                        </Box>
                    </Card>
                ))}
            </Stack>

            {projects.length === 0 && !error && (
                <Box className="bf-card" style={{ padding: '3rem', textAlign: 'center' }}>
                    <Text c="dimmed">Inga projekt hittades i databasen än.</Text>
                </Box>
            )}

            {error && (
                <Box className="bf-card" style={{ padding: '2rem', border: '1px solid rgba(255,0,0,0.2)' }}>
                    <Text color="red" ta="center">{error}</Text>
                </Box>
            )}
        </>
    );
}
