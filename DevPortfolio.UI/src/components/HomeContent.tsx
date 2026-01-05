import React from 'react';
import { Grid, Stack, Box, Title, Group, Button } from '@mantine/core';
import { ArrowUpRight } from 'lucide-react';
import ExperienceListIcons from './ExperienceListIcons';
import SkillListIcons from './SkillListIcons';
import ProjectList from './ProjectList';
import LinkedInRecommendations from './LinkedInRecommendations';

export default function HomeContent() {
    return (
        <>
            {/* MIDDLE COLUMN: Experience & Skills */}
            <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                <Stack gap={32} style={{ height: '800px' }}>
                    <ExperienceListIcons />
                    <SkillListIcons />
                </Stack>
            </Grid.Col>

            {/* RIGHT COLUMN: Projects */}
            <Grid.Col span={{ base: 12, md: 12, lg: 4 }}>
                <Box
                    className="bf-card"
                    style={{
                        padding: '2rem',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        minHeight: '800px',
                        maxHeight: '800px'
                    }}
                >
                    <Group justify="space-between" align="center" mb="2rem">
                        <Title order={2} style={{ fontSize: '1.5rem' }}>Recent Projects</Title>
                        <Button
                            component="a"
                            href="/projects"
                            variant="subtle"
                            color="gray"
                            radius="s"
                            size="sm"
                            rightSection={<ArrowUpRight size={16} aria-label="Visa alla projekt" />}
                        >
                            View All
                        </Button>
                    </Group>

                    <Box style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
                        <ProjectList />
                    </Box>
                </Box>
            </Grid.Col>

            {/* BOTTOM ROW: LinkedIn Recommendations */}
            <Grid.Col span={12}>
                <LinkedInRecommendations />
            </Grid.Col>
        </>
    );
}
