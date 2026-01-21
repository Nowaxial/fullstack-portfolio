import React from 'react';
import { Grid, Box, Title, Text, Stack, TextInput, Textarea, Button, Group } from '@mantine/core';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactContent() {
    return (
        <Grid.Col span={{ base: 12, md: 12, lg: 8 }}>
            <Box
                className="bf-card"
                style={{
                    padding: '3rem',
                    height: '100%',
                }}
            >
                <Title order={1} mb="xl" style={{ fontSize: '3rem', fontWeight: 800 }}>Let's Work Together 🤝</Title>

                <Grid gutter={40}>
                    <Grid.Col span={{ base: 12, md: 5 }}>
                        <Stack gap="xl">
                            <Box>
                                <Group gap="md" mb="xs">
                                    <Box style={{ color: 'var(--accent-color)' }}><Mail size={24} aria-label="E-post" /></Box>
                                    <Text fw={700} size="lg">Email</Text>
                                </Group>
                                <Text c="dimmed">maria.toledo.silva@outlook.com</Text>
                            </Box>

                            <Box>
                                <Group gap="md" mb="xs">
                                    <Box style={{ color: 'var(--accent-color)' }}><Phone size={24} aria-label="Telefon" /></Box>
                                    <Text fw={700} size="lg">Phone</Text>
                                </Group>
                                <Text c="dimmed">+46762769172</Text>
                            </Box>

                            <Box>
                                <Group gap="md" mb="xs">
                                    <Box style={{ color: 'var(--accent-color)' }}><MapPin size={24} aria-label="Plats" /></Box>
                                    <Text fw={700} size="lg">Location</Text>
                                </Group>
                                <Text c="dimmed">Göteborg, Sweden</Text>
                            </Box>
                        </Stack>
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 7 }}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <Stack gap="md">
                                <TextInput
                                    label="Name"
                                    placeholder="Your Name"
                                    size="md"
                                    radius="md"
                                    styles={{ input: { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' } }}
                                />
                                <TextInput
                                    label="Email"
                                    placeholder="your@email.com"
                                    size="md"
                                    radius="md"
                                    styles={{ input: { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' } }}
                                />
                                <Textarea
                                    label="Message"
                                    placeholder="How can I help you?"
                                    minRows={4}
                                    size="md"
                                    radius="md"
                                    styles={{ input: { backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' } }}
                                />
                                <Button
                                    size="lg"
                                    radius="10px"
                                    color="orange"
                                    rightSection={<Send size={18} aria-label="Skicka meddelande" />}
                                    style={{ color: '#14213D', fontWeight: 800 }}
                                >
                                    Send Message
                                </Button>
                            </Stack>
                        </form>
                    </Grid.Col>
                </Grid>
            </Box>
        </Grid.Col>
    );
}
