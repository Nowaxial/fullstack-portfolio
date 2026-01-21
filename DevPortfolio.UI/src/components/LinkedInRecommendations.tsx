import { useEffect, useState, useRef } from 'react';
import { Box, Title, Text, Stack, Image } from '@mantine/core';
import { Quote, Linkedin } from 'lucide-react';

interface Recommendation {
    id: number;
    name: string;
    position: string;
    company: string;
    text: string;
    profileImage?: string;
    profileUrl?: string;
}

export default function LinkedInRecommendations() {
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        fetch('/data/recommendations.json')
            .then((res) => {
                if (!res.ok) throw new Error(res.statusText);
                return res.json();
            })
            .then(setRecommendations)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // Animation med transform för maximal smoothness
    useEffect(() => {
        if (recommendations.length <= 2 || !contentRef.current || !containerRef.current) return;

        let animationSpeed = 0.5; // Justera detta för att ändra hastighet
        let position = 0;
        let lastTimestamp: number | null = null;

        const animate = (timestamp: number) => {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const deltaTime = timestamp - lastTimestamp;
            lastTimestamp = timestamp;

            position -= animationSpeed * (deltaTime / 16); // 16ms ≈ 60fps

            // När vi har rört oss hela bredden av originaldata, återställ
            if (contentRef.current) {
                const originalWidth = contentRef.current.scrollWidth / 2;
                if (-position >= originalWidth) {
                    position = 0;
                }
            }

            if (contentRef.current) {
                contentRef.current.style.transform = `translateX(${position}px)`;
            }

            rafRef.current = requestAnimationFrame(animate);
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, [recommendations.length]);

    if (loading) return <Text>Laddar rekommendationer…</Text>;
    if (error) return <Text c="red">Fel: {error}</Text>;
    if (recommendations.length === 0) return null;

    const useCarousel = recommendations.length > 2;

    const RecommendationCard = ({ rec }: { rec: Recommendation }) => (
        <Box
            className="recommendation-card"
            style={{
                padding: '1.5rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-color)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
                flexShrink: 0,
                height: '100%',
                flex: 1
            }}
            onMouseEnter={() => {

                if (rafRef.current) {
                    cancelAnimationFrame(rafRef.current);
                }
            }}
            onMouseLeave={() => {

                if (recommendations.length > 2) {
                    // Starta animationen igen
                    let animationSpeed = 0.5;
                    let position = parseFloat(contentRef.current?.style.transform.replace('translateX(', '').replace('px)', '') || '0');
                    let lastTimestamp: number | null = null;

                    const animateOnLeave = (timestamp: number) => {
                        if (!lastTimestamp) lastTimestamp = timestamp;
                        const deltaTime = timestamp - lastTimestamp;
                        lastTimestamp = timestamp;

                        position -= animationSpeed * (deltaTime / 16);
                        if (contentRef.current) {
                            const originalWidth = contentRef.current.scrollWidth / 2;
                            if (-position >= originalWidth) {
                                position = 0;
                            }
                            contentRef.current.style.transform = `translateX(${position}px)`;
                        }

                        rafRef.current = requestAnimationFrame(animateOnLeave);
                    };
                    rafRef.current = requestAnimationFrame(animateOnLeave);
                }
            }}
        >
            <Quote
                size={24}
                style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    opacity: 0.25,
                    color: 'var(--accent-color)',
                }}
                aria-hidden
            />
            <Stack gap="sm">
                <Image
                    component={rec.profileUrl ? "a" : "div"}
                    href={rec.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    src={rec.profileImage}
                    w={48}
                    h={48}
                    radius="md"
                    alt={rec.name}
                    loading="lazy"
                    fallbackSrc="/images/project-placeholder.png"
                    style={{ cursor: rec.profileUrl ? 'pointer' : 'default' }}
                />
                <Text fw={700} size="sm">
                    {rec.name}
                </Text>
                <Text size="xs" c="dimmed">
                    {rec.position} • {rec.company}
                </Text>
                <Text size="sm" fs="italic">
                    "{rec.text}"
                </Text>
            </Stack>
        </Box>
    );

    return (
        <Box
            style={{
                backgroundColor: 'var(--bg-card)',
                backdropFilter: 'blur(16px)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                transition: 'var(--transition-normal)',
                position: 'relative',
                overflow: 'hidden',
                padding: '2rem'
            }}
        >
            {/* Header */}
            <Box
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    alignItems: 'center',
                }}
            >
                <Title order={2} size="sm" tt="uppercase">
                    LinkedIn Rekommendationer
                </Title>
                <Linkedin size={20} />
            </Box>

            {/* ===== STATISK HORISONTALE LAYOUT (1–2 kort) ===== */}
            {!useCarousel && (
                <Box style={{ display: 'flex', gap: '1.5rem', flexDirection: 'row' }}>
                    {recommendations.map((rec) => (
                        <Box key={rec.id} style={{ flex: '1 1 calc(50% - 0.75rem)' }}>
                            <RecommendationCard rec={rec} />
                        </Box>
                    ))}
                </Box>
            )}

            {/* ===== OÄNDLIG LOOPING SCROLL (3+ kort) ===== */}
            {useCarousel && (
                <Box
                    ref={containerRef}
                    style={{
                        overflow: 'hidden',
                        width: '100%',
                        padding: '1rem 0',
                    }}
                >
                    <Box
                        ref={contentRef}
                        style={{
                            display: 'flex',
                            gap: '2rem',
                            willChange: 'transform',
                            transform: 'translateX(0px)',
                            transition: 'none',
                        }}
                    >
                        {/* Dubbel rendering för jämn loop */}
                        {[...recommendations, ...recommendations].map((rec, index) => (
                            <RecommendationCard key={`dup-${rec.id}-${index}`} rec={rec} />
                        ))}
                    </Box>
                </Box>
            )}

            <style>{`
                .recommendation-card {
                    transition: var(--transition-normal);
                }
                .recommendation-card:hover {
                    transform: scale(1.02) translateY(-4px);
                    background-color: var(--bg-card-hover) !important;
                    border-color: var(--accent-color) !important;
                    box-shadow: 
                        0 20px 40px rgba(20, 33, 61, 0.15), 
                        0 0 20px rgba(252, 163, 17, 0.1);
                }
                [data-mantine-color-scheme="dark"] .recommendation-card:hover {
                    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), 0 0 20px rgba(252, 163, 17, 0.1);
                }
            `}</style>
        </Box>
    );
}