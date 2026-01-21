import React from 'react';
import { Title, Text, Button, Group, Box, ActionIcon } from '@mantine/core';
import { Github, Linkedin, Phone, Copy, FileUser } from 'lucide-react';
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
                    width: 'min(300px, 100%)',
                    aspectRatio: '1/1',
                    borderRadius: '10px',
                    backgroundImage: 'url("https://media.licdn.com/dms/image/v2/D4D03AQE-Hm1PRb5SpA/profile-displayphoto-scale_400_400/B4DZm4oWvpIgAg-/0/1759739211242?e=1770249600&v=beta&t=Mu8ugvMLCbNHZjWtWhDMNkS1zefOvVRVhQDgxE6_uLo")',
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
                        leftSection={<Phone size={20} aria-label="Telefon" />}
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
                        leftSection={<Copy size={20} aria-label="Kopiera e-post" />}
                        variant="default"
                        size="xl"
                        radius="xs"
                        style={{
                            height: '60px',
                            fontWeight: 800,
                            fontSize: '1.0rem',
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)'
                        }}
                        onClick={() => {
                            navigator.clipboard.writeText('maria.toledo.silva@outlook.com');
                        }}
                    >
                        {t.profile.cta_email}
                    </Button>
                </Group>

                <Group gap="md" justify="center">
                    <ActionIcon
                        component="a"
                        href="https://github.com/Nowaxial"
                        target="_blank"
                        size="xl"
                        variant="subtle"
                        radius="md"
                        style={{ width: '50px', height: '50px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                        aria-label="GitHub"
                    >
                        <Github size={22} color="var(--text-primary)" />
                    </ActionIcon>

                    <ActionIcon
                        component="a"
                        href="https://www.linkedin.com/in/mariatoledosilva/"
                        target="_blank"
                        size="xl"
                        variant="subtle"
                        radius="md"
                        style={{ width: '50px', height: '50px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={22} color="var(--text-primary)" />
                    </ActionIcon>

                    <ActionIcon
                        component="a"
                        href="/cv.pdf"
                        target="_blank"
                        size="xl"
                        variant="subtle"
                        radius="md"
                        style={{ width: '50px', height: '50px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                        aria-label="Mitt CV"
                    >
                        <FileUser size={22} color="var(--text-primary)" />
                    </ActionIcon>
                </Group>
            </Box>
        </Box>
    );
}
