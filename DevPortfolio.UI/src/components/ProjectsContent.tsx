import React from 'react';
import { Grid, Box, Title, Button, Group } from '@mantine/core';
import { ArrowUpRight } from 'lucide-react';
import ProjectList from './ProjectList';

export default function ProjectsContent() {
    return (
        <Grid.Col span={{ base: 12, md: 12, lg: 8 }}>
            <Box
                className="bf-card"
                style={{
                    padding: '2.5rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden'
                }}
            >
                <Group justify="space-between" align="center" mb="2.5rem">
                    <Title order={2} style={{ fontSize: '2.4rem' }}>Mina Projekt</Title>
                </Group>

                <Box style={{ flex: 1, minWidth: 0 }}>
                    <ProjectList />
                </Box>
            </Box>
        </Grid.Col>
    );
}
