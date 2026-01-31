import React, { useState } from 'react';
import styles from './KakikakiOverlay.module.css';
import type { KakikakiPart, PinFeather } from '../../types';

interface KakikakiOverlayProps {
    pinFeathers: PinFeather[];
    onInteract: (part: KakikakiPart) => void;
    onRemovePinFeather: (id: string) => void;
    reaction: 'happy' | 'angry' | 'normal' | null;
}

export const KakikakiOverlay: React.FC<KakikakiOverlayProps> = ({
    pinFeathers,
    onInteract,
    onRemovePinFeather
}) => {
    const [effects, setEffects] = useState<{ id: number, x: number, y: number, content: string }[]>([]);

    const addEffect = (x: number, y: number, content: string) => {
        const id = Date.now();
        setEffects(prev => [...prev, { id, x, y, content }]);
        setTimeout(() => {
            setEffects(prev => prev.filter(e => e.id !== id));
        }, 1000);
    };

    const handleClickArea = (e: React.MouseEvent, part: KakikakiPart) => {
        e.stopPropagation(); // Prevent bubbling if needed
        onInteract(part);

        // Visual feedback based on part/potential reaction
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Note: Reaction prop updates after parent processes it, so we might predict or wait.
        // For distinct click feedback, let's just show simple tap effect immediately, 
        // or rely on parent to pass "lastReaction" trigger if we want to be precise.
        // But simplified:
        if (part === 'head') addEffect(x, y, '❤️');
        if (part === 'body') addEffect(x, y, '💢');
        if (part === 'bottom') addEffect(x, y, '🎵');
    };

    const handlePinClick = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        onRemovePinFeather(id);

        // Just adding effect at click position
        // Ideally we need relative coords to the container.
        // This logic handles click on elements inside the relative container.

        // Simple hack: 
        addEffect(
            (e.target as HTMLElement).offsetLeft,
            (e.target as HTMLElement).offsetTop,
            '✨'
        );
    };

    return (
        <div className={styles.overlay}>
            {/* Hit Areas */}
            <div
                className={`${styles.area} ${styles.headArea}`}
                onClick={(e) => handleClickArea(e, 'head')}
            />
            <div
                className={`${styles.area} ${styles.bodyArea}`}
                onClick={(e) => handleClickArea(e, 'body')}
            />
            <div
                className={`${styles.area} ${styles.bottomArea}`}
                onClick={(e) => handleClickArea(e, 'bottom')}
            />

            {/* Pin Feathers */}
            {pinFeathers.map(pin => (
                <div
                    key={pin.id}
                    className={styles.pinFeather}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    onClick={(e) => handlePinClick(e, pin.id)}
                    title="ほぐす！"
                />
            ))}

            {/* Effects */}
            {effects.map(effect => (
                <div
                    key={effect.id}
                    className={styles.particle}
                    style={{ left: effect.x, top: effect.y }}
                >
                    {effect.content}
                </div>
            ))}
        </div>
    );
};
