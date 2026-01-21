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
                        className="bf-card project-card"
                        style={{
                            overflow: 'hidden',
                            border: 'none',
                            backgroundColor: 'transparent',
                            cursor: 'pointer'
                        }}
                    >
                        {/* Project Preview Image with Overlay */}
                        <Box
                            style={{
                                width: '100%',
                                aspectRatio: '16/10',
                                borderRadius: 'var(--border-radius)',
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                backgroundImage: `url(${project.previewImage || '/images/project-placeholder.png'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                position: 'relative',
                                overflow: 'hidden',
                                border: '1px solid var(--border-color)',
                                transition: 'transform 0.5s ease'
                            }}
                            className="project-image-container"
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
                                    size="xl"
                                    variant="filled"
                                    color="orange"
                                    radius="xl"
                                    aria-label={`Öppna projekt ${project.title}`}
                                    className="project-action-button"
                                    style={{
                                        color: '#14213D',
                                        boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                                        display: (project.liveUrl || project.githubUrl) ? 'flex' : 'none',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <ArrowUpRight size={24} strokeWidth={2.5} />
                                </ActionIcon>
                            </Box>

                            {/* Info Overlay (Bottom) */}
                            <Box
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '2rem',
                                    zIndex: 2,
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
                                    transition: 'background 0.3s ease'
                                }}
                                className="project-info-overlay"
                            >
                                <Stack gap="xs">
                                    <Group gap={8}>
                                        {project.techStack.split(',').map((tech, idx) => (
                                            <Badge
                                                key={idx}
                                                variant="filled"
                                                color="rgba(255, 255, 255, 0.15)"
                                                size="sm"
                                                radius="sm"
                                                style={{
                                                    fontWeight: 700,
                                                    textTransform: 'uppercase',
                                                    color: 'white',
                                                    backdropFilter: 'blur(4px)',
                                                    border: '1px solid rgba(255,255,255,0.1)'
                                                }}
                                            >
                                                {tech.trim()}
                                            </Badge>
                                        ))}
                                    </Group>
                                    <Title order={3} style={{
                                        fontSize: '1.75rem',
                                        color: 'white',
                                        fontWeight: 800,
                                        letterSpacing: '-0.5px'
                                    }}>
                                        {project.title}
                                    </Title>
                                    <Text size="sm" c="gray.3" lineClamp={2} style={{ maxWidth: '90%' }}>
                                        {project.description}
                                    </Text>
                                </Stack>
                            </Box>
                        </Box>
                    </Card>
                ))}
            </Stack>

            <style>{`
                .project-card {
                    transition: var(--transition-normal);
                }
                .project-card:hover {
                    transform: translateY(-8px) scale(1.01);
                }
                .project-card:hover .project-image-container {
                    border-color: var(--accent-color) !important;
                }
                .project-card:hover .project-action-button {
                    transform: rotate(45deg) scale(1.1);
                    background-color: white !important;
                }
                .project-card:hover .project-info-overlay {
                    background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 70%, transparent 100%);
                }
            `}</style>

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
