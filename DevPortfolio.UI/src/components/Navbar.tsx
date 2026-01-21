import React, { useState, useEffect } from 'react';
import { Group, Button, ActionIcon, useMantineColorScheme, useComputedColorScheme, Container, Box, Text, Burger, Drawer, Stack, Title, Menu } from '@mantine/core';
import { useDisclosure, useWindowScroll, useMediaQuery } from '@mantine/hooks';
import { Sun, Moon, User, Code2, Briefcase, Mail, Home, Info, Languages, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
    const { setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('dark', { getInitialValueInEffect: true });
    const [opened, { toggle, close }] = useDisclosure(false);
    const [scroll] = useWindowScroll();
    const isMobile = useMediaQuery('(max-width: 768px)');
    const [activeSection, setActiveSection] = useState('/');
    const { language, setLanguage, t } = useLanguage();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setActiveSection(window.location.pathname);
        }
    }, []);

    const toggleColorScheme = () => {
        setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark');
    };

    const navLinks = [
        { label: t.nav.home, href: '/', icon: <Home size={22} aria-label="Hem" /> },
        { label: t.nav.about, href: '/about', icon: <Info size={22} aria-label="Om mig" /> },
        { label: t.nav.projects, href: '/projects', icon: <Code2 size={22} aria-label="Projekt" /> },
        { label: t.nav.contact, href: '/contact', icon: <Mail size={22} aria-label="Kontakt" /> },
    ];

    const isScrolled = scroll.y > 10;
    // Apply full-width sticky look ONLY on mobile
    const useStickyStyle = isScrolled && isMobile;

    return (
        <Box
            component="nav"
            style={{
                position: 'fixed',
                top: !isMobile ? '1rem' : 0,
                left: !isMobile ? '50%' : 0,
                right: !isMobile ? 'auto' : 0,
                transform: !isMobile ? 'translateX(-50%)' : 'none',
                width: !isMobile ? 'min(95%, 1340px)' : '100%',
                maxWidth: '100%',
                zIndex: 1000,
                backgroundColor: isScrolled ? 'rgba(20, 33, 61, 0.5)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(16px)' : 'none',
                border: (isScrolled && !isMobile) ? '1px solid var(--border-color)' : 'none',
                borderBottom: (isScrolled && isMobile) ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
                borderRadius: !isMobile ? 'var(--border-radius)' : 0,
                transition: 'all 0.3s ease',
                padding: '1rem 0',
                boxShadow: (isScrolled && !isMobile) ? '0 10px 30px rgba(0,0,0,0.2)' : 'none',
            }}
        >
            <Container size="xl" style={{ maxWidth: '1340px' }}>
                <Group justify="space-between" align="center">
                    {/* Brand */}
                    <Group gap="xs" style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
                        <Box
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, var(--accent-color) 0%, #FF6B00 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: 800,
                                fontSize: '1.2rem',
                                boxShadow: '0 4px 12px rgba(255, 107, 0, 0.3)'
                            }}
                        >
                            MT
                        </Box>
                        <Text fw={800} size="xl" style={{ letterSpacing: '-0.5px' }}>
                            Maria Toledo
                        </Text>
                    </Group>

                    {/* Desktop Navigation */}
                    <Group gap="2.5rem" visibleFrom="md" style={{
                        
                        padding: '0.5rem 2rem',
                        
                        backdropFilter: 'blur(10px)'
                    }}>
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href;

                            return (
                                <Text
                                    key={link.href}
                                    component="a"
                                    href={link.href}
                                    style={{
                                        color: isActive ? 'var(--accent-color)' : 'var(--text-primary)',
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        opacity: isActive ? 1 : 0.75,
                                        transition: 'all 0.2s ease',
                                        cursor: 'pointer',
                                        textDecoration: isActive ? 'underline' : 'none',
                                        textUnderlineOffset: '8px',
                                        textDecorationThickness: '2px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.opacity = '1';
                                            e.currentTarget.style.color = 'var(--accent-color)';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive) {
                                            e.currentTarget.style.opacity = '0.75';
                                            e.currentTarget.style.color = 'var(--text-primary)';
                                        }
                                    }}
                                >
                                    <Box style={{ display: 'flex' }}>{link.icon}</Box>
                                    {link.label}
                                </Text>
                            );
                        })}
                    </Group>

                    {/* Right Side Actions */}
                    <Group gap="sm">
                        {/* Language Dropdown */}
                        <Menu shadow="md" width={200} position="bottom-end">
                            <Menu.Target>
                                <Button
                                    variant="subtle"
                                    size="sm"
                                    leftSection={<Languages size={18} aria-label="Språk" />}
                                    styles={{ root: { color: 'var(--text-primary)' } }}
                                >
                                    {language === 'sv' ? 'Sv' : 'En'}
                                </Button>
                            </Menu.Target>

                            <Menu.Dropdown>
                                <Menu.Item
                                    leftSection={<span style={{ fontSize: '1.2rem' }}>🇸🇪</span>}
                                    rightSection={language === 'sv' && <Check size={14} aria-label="Valt språk" />}
                                    onClick={() => setLanguage('sv')}
                                >
                                    Svenska
                                </Menu.Item>
                                <Menu.Item
                                    leftSection={<span style={{ fontSize: '1.2rem' }}>🇬🇧</span>}
                                    rightSection={language === 'en' && <Check size={14} aria-label="Valt språk" />}
                                    onClick={() => setLanguage('en')}
                                >
                                    English
                                </Menu.Item>
                            </Menu.Dropdown>
                        </Menu>

                        <ActionIcon
                            variant="default"
                            size="lg"
                            radius="md"
                            onClick={toggleColorScheme}
                            aria-label="Toggle color scheme"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)'
                            }}
                        >
                            {computedColorScheme === 'dark' ? <Sun size={20} aria-label="Ljust tema" /> : <Moon size={20} aria-label="Mörkt tema" />}
                        </ActionIcon>

                        <Burger opened={opened} onClick={toggle} hiddenFrom="md" size="sm" />
                    </Group>
                </Group>
            </Container>

            {/* Mobile Drawer */}
            <Drawer
                opened={opened}
                onClose={close}
                size="100%"
                padding="md"
                hiddenFrom="md"
                zIndex={1000}
                styles={{
                    content: { backgroundColor: 'var(--mantine-color-body)' },
                    header: { backgroundColor: 'transparent' }
                }}
            >
                <Stack gap="xl" mt="xl" align="center">
                    {navLinks.map((link) => (
                        <Text
                            key={link.href}
                            component="a"
                            href={link.href}
                            size="xl"
                            fw={700}
                            onClick={close}
                            style={{
                                color: activeSection === link.href ? 'var(--accent-color)' : 'var(--text-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            {link.icon}
                            {link.label}
                        </Text>
                    ))}

                </Stack>
            </Drawer>
        </Box>
    );
}
