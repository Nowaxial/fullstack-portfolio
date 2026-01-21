import React from 'react';
import { Grid, Stack } from '@mantine/core';
import ExperienceList from './ExperienceList';
import SkillsList from './SkillsList';
import Hero from './Hero';

export default function AboutContent() {
    return (
        <>
            <Grid.Col span={{ base: 12, lg: 8 }}>
                <Hero />
            </Grid.Col>
        </>
    );
}
