import { useRef, useState, useCallback } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { VideoPlayer, KeplerVideoSurfaceView } from '@amazon-devices/react-native-w3cmedia';
import { Episode } from '@/types';

const SKIP_SECONDS = 15;

function formatDuration(seconds: number | null | undefined): string {
    if (seconds == null || !isFinite(seconds) || seconds < 0) return '0:00';
    const totalSecs = Math.floor(seconds);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    if (hrs > 0) {
        return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function PlayerScreen({ route }: any) {
    const episode: Episode = route.params.episode;
    const artwork = episode.feedImage || episode.image;

    const videoPlayer = useRef<VideoPlayer | null>(new VideoPlayer());
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(episode.duration || 0);

    const onSurfaceViewCreated = useCallback(async (surfaceHandle: string) => {
        const player = videoPlayer.current;
        if (!player) return;

        await player.initialize();
        player.setSurfaceHandle(surfaceHandle);

        player.addEventListener('loadedmetadata', () => {
            if (player.duration && isFinite(player.duration)) {
                setDuration(player.duration);
            }
        });

        player.addEventListener('timeupdate', () => {
            setCurrentTime(player.currentTime);
        });

        player.addEventListener('ended', () => {
            setIsPlaying(false);
        });

        player.addEventListener('error', (e: any) => {
            console.error('Player error:', e);
        });

        player.autoplay = true;

        player.src = episode.enclosureUrl;

        setIsPlaying(true);
    }, []);

    const onSurfaceViewDestroyed = useCallback(async (surfaceHandle: string) => {
        const player = videoPlayer.current;
        if (!player) return;

        player.clearSurfaceHandle(surfaceHandle);
        await player.deinitialize();
        videoPlayer.current = null;
    }, []);

    const togglePlayPause = useCallback(() => {
        const player = videoPlayer.current;
        if (!player) return;

        if (player.paused) {
            player.play();
            setIsPlaying(true);
        } else {
            player.pause();
            setIsPlaying(false);
        }
    }, []);

    const skipBackward = useCallback(() => {
        const player = videoPlayer.current;
        if (!player) return;
        player.currentTime = Math.max(0, player.currentTime - SKIP_SECONDS);
    }, []);

    const skipForward = useCallback(() => {
        const player = videoPlayer.current;
        if (!player) return;
        player.currentTime = Math.min(player.duration || 0, player.currentTime + SKIP_SECONDS);
    }, []);

    const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <View style={styles.screen}>
            {/* Background artwork with overlay */}
            <Image
                style={styles.backgroundArt}
                source={{ uri: artwork }}
                blurRadius={20}
            />
            <View style={styles.overlay} />

            {/* Content */}
            <View style={styles.content}>
                {/* Left: artwork */}
                <Image
                    style={styles.artwork}
                    source={{ uri: artwork }}
                />

                {/* Right: info + controls */}
                <View style={styles.right}>
                    <View style={styles.info}>
                        <Text style={styles.nowPlaying}>NOW PLAYING</Text>
                        <Text style={styles.title} numberOfLines={2}>{episode.title}</Text>
                        <Text style={styles.subtitle}>{episode.datePublishedPretty}</Text>
                    </View>

                    {/* Progress */}
                    <View style={styles.progressSection}>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
                            <View style={[styles.progressThumb, { left: `${progressPercent}%` }]} />
                        </View>
                        <View style={styles.timeRow}>
                            <Text style={styles.time}>{formatDuration(currentTime)}</Text>
                            <Text style={styles.time}>{formatDuration(duration)}</Text>
                        </View>
                    </View>

                    {/* Controls */}
                    <View style={styles.controls}>
                        <Pressable style={styles.controlButton} onPress={skipBackward}>
                            <Text style={styles.controlText}>-{SKIP_SECONDS}s</Text>
                        </Pressable>
                        <Pressable style={styles.playButton} onPress={togglePlayPause}>
                            <Text style={styles.playText}>{isPlaying ? '⏸' : '▶'}</Text>
                        </Pressable>
                        <Pressable style={styles.controlButton} onPress={skipForward}>
                            <Text style={styles.controlText}>+{SKIP_SECONDS}s</Text>
                        </Pressable>
                    </View>
                </View>
            </View>

            {/* Hidden video surface for audio playback */}
            <KeplerVideoSurfaceView
                style={styles.videoSurface}
                onSurfaceViewCreated={onSurfaceViewCreated}
                onSurfaceViewDestroyed={onSurfaceViewDestroyed}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    backgroundArt: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    content: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 80,
        gap: 60,
    },
    artwork: {
        width: 320,
        height: 320,
        borderRadius: 12,
    },
    right: {
        flex: 1,
        gap: 28,
    },
    info: {
        gap: 8,
    },
    nowPlaying: {
        fontSize: 13,
        fontWeight: '700',
        color: '#e50914',
        letterSpacing: 2,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    subtitle: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.6)',
    },
    progressSection: {
        gap: 8,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 3,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#e50914',
        borderRadius: 3,
    },
    progressThumb: {
        position: 'absolute',
        top: -5,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#e50914',
        marginLeft: -8,
    },
    timeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    time: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 24,
    },
    controlButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    controlText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
    playButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#e50914',
        alignItems: 'center',
        justifyContent: 'center',
    },
    playText: {
        fontSize: 32,
        color: '#ffffff',
    },
    videoSurface: {
        width: 0,
        height: 0,
        position: 'absolute',
    },
});
