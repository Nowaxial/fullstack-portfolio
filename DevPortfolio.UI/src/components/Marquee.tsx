import React from 'react';
import { Box, Text } from '@mantine/core';

export default function Marquee() {
    return (
        <Box
            style={{
                width: '100vw',
                position: 'relative',
                left: '50%',
                right: '50%',
                marginLeft: '-50vw',
                marginRight: '-50vw',
                backgroundColor: 'var(--accent-color)',
                padding: '12px 0',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                display: 'flex'
            }}
        >
            <Box
                style={{
                    display: 'flex',
                    animation: 'marquee 20s linear infinite'
                }}
            >
                {[...Array(10)].map((_, i) => (
                    <Text
                        key={i}
                        fw={800}
                        size="xl"
                        style={{
                            color: '#fff',
                            padding: '0 40px',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            fontSize: '1.2rem'
                        }}
                    >
                        Available for Hire • .NET Expert • Frontend Specialist • Open to Projects •
                    </Text>
                ))}
            </Box>

            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </Box>
    );
}
