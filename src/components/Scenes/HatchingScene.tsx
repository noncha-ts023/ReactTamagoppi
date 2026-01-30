import React, { useEffect, useState } from 'react';
import { useGame } from '../../context/GameContext';

import styles from './HatchingScene.module.css';

export const HatchingScene: React.FC = () => {
    const { dispatch } = useGame();
    const [isHatching, setIsHatching] = useState(false);

    useEffect(() => {
        // Auto hatch after 3 seconds if no interaction
        const timer = setTimeout(() => {
            hatch();
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    const hatch = () => {
        if (isHatching) return;
        setIsHatching(true);

        // Always start with baby
        const characterId = 'tamago_baby';

        // Delay slightly for effect
        setTimeout(() => {
            dispatch({
                type: 'START_GAME',
                payload: { characterId }
            });
        }, 500); // Wait for flash or sound
    };

    return (
        <div className={styles.container}>
            <div className={`${styles.egg} ${isHatching ? styles.Shake : ''}`} onClick={hatch}>
                🥚
            </div>
            <p className={styles.instruction}>
                {isHatching ? "Hatching!" : "Tap the egg!"}
            </p>
            <div className={`${styles.hatchingOverlay} ${isHatching ? styles.flash : ''}`} />
        </div>
    );
};
