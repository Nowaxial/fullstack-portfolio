import React from 'react';
import { Title, Text, Button, Group, Box, ActionIcon } from '@mantine/core';
import { Facebook, Github, Youtube, Linkedin, Phone, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProfileCard() {
    const { t } = useLanguage();

    return (
        <Box
            className="bf-card"
            style={{
                height: '100%',
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                minHeight: '800px',
                maxHeight: '800px'
            }}
        >
            <Box
                style={{
                    width: 'min(280px, 100%)',
                    aspectRatio: '1/1',
                    borderRadius: '10px',
                    backgroundImage: 'url("/images/profile.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    marginBottom: '1rem',
                    border: '6px solid var(--bg-card)',
                    boxShadow: '0 0 0 1px var(--border-color)'
                }}
            />

            <Box style={{ width: '100%' }}>
                <Title order={2} mb="md" style={{ fontSize: '2rem', fontWeight: 800 }}>{t.profile.title}</Title>

                <Text size="md" mb="2rem" style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '1rem' }}>
                    {t.profile.bio}
                </Text>

                <Group gap="md" mb="1.5rem" grow>
                    <Button
                        leftSection={<Phone size={20} />}
                        size="xl"
                        radius="xs"
                        color="orange"
                        style={{ height: '60px', color: '#14213D', fontWeight: 800, fontSize: '1.0rem' }}
                        component="a"
                        href="/contact"
                    >
                        {t.profile.cta_call}
                    </Button>

                    <Button
                        leftSection={<Copy size={20} />}
                        variant="default"
                        size="xl"
                        radius="xs"
                        style={{ height: '60px', fontWeight: 800, fontSize: '1.0rem', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}
                        onClick={() => {
                            navigator.clipboard.writeText('example@example.com');
                        }}
                    >
                        {t.profile.cta_email}
                    </Button>
                </Group>

                <Group gap="md" justify="center">
                    <ActionIcon size="xl" variant="subtle" radius="md" style={{ width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                        <Facebook size={22} color="white" />
                    </ActionIcon>
                    <ActionIcon size="xl" variant="subtle" radius="md" style={{ width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                        <Github size={22} color="white" />
                    </ActionIcon>
                    <ActionIcon size="xl" variant="subtle" radius="md" style={{ width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                        <Youtube size={22} color="white" />
                    </ActionIcon>
                    <ActionIcon size="xl" variant="subtle" radius="md" style={{ width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                        <Linkedin size={22} color="white" />
                    </ActionIcon>
                </Group>
            </Box>
        </Box>
    );
}
