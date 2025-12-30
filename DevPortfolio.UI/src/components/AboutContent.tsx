import React from 'react';
import { Grid, Stack } from '@mantine/core';
import ExperienceList from './ExperienceList';
import SkillsList from './SkillsList';

export default function AboutContent() {
    return (
        <>
            <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                <ExperienceList />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 12, lg: 4 }}>
                <SkillsList />
            </Grid.Col>
        </>
    );
}
