import React from 'react';
import { MantineProvider, createTheme, Box, Grid } from '@mantine/core';
import Navbar from './Navbar';
import Marquee from './Marquee';
import ProfileCard from './ProfileCard';
import { LanguageProvider } from '../context/LanguageContext';

const theme = createTheme({
    primaryColor: 'orange',
    fontFamily: 'Inter, sans-serif',
    headings: {
        fontFamily: 'Bricolage Grotesque, sans-serif',
    },
});

interface PageShellProps {
    children: React.ReactNode;
}

export default function PageShell({ children }: PageShellProps) {
    return (
        <LanguageProvider>
            <MantineProvider theme={theme} defaultColorScheme="dark">
                <Navbar />

                <Box style={{ paddingTop: '120px', marginBottom: '40px' }}></Box>

                <main style={{ maxWidth: '1340px', margin: '0 auto', padding: '0 1.5rem 4rem' }}>
                    <Grid gutter={32} align="stretch">
                        {/* COLUMN 1: ALWAYS PROFILE CARD */}
                        <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                            <ProfileCard />
                        </Grid.Col>

                        {/* COLUMNS 2 & 3: DYNAMIC CONTENT */}
                        {children}
                    </Grid>
                </main>
            </MantineProvider>
        </LanguageProvider>
    );
}
