import React from 'react';
import { Box, Title, Text, Group } from '@mantine/core';

export default function Hero() {
    return (
        <Box
            className="bf-card"
            style={{
                padding: 'clamp(2.5rem, 6vw, 4rem)',
                minHeight: '400px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                height: '100%'
            }}
        >
            <Text
                size="xl"
                mb="md"
                fw={700}
                style={{
                    color: 'var(--accent-color)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                }}
            >
                TILLGÄNGLIG FÖR PROJEKT 👋
            </Text>

            <Title
                order={1}
                style={{
                    fontSize: 'clamp(3rem, 7vw, 4.5rem)',
                    marginBottom: '2rem',
                    color: 'var(--text-primary)',
                    lineHeight: 1.1
                }}
            >
                Jag bygger <span style={{ color: 'var(--accent-color)' }}>digitala upplevelser</span> med precision.
            </Title>

            <Text
                size="xl"
                style={{
                    color: 'var(--text-secondary)',
                    maxWidth: '650px',
                    fontSize: '1.4rem',
                    lineHeight: 1.4
                }}
            >
                Specialist på robusta .NET-backendar och moderna React-gränssnitt.
                Låt oss förvandla din idé till verklighet.
            </Text>
        </Box>
    );
}
