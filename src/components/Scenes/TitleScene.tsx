import React from 'react';
import { useGame } from '../../context/GameContext';
import styles from './TitleScene.module.css';

export const TitleScene: React.FC = () => {
    const { dispatch } = useGame();

    const handleStart = () => {
        dispatch({ type: 'OPEN_SHOP' });
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>TAMAGOPPI</h1>
            <p className={styles.subtitle}>A Pixel Art Virtual Pet</p>

            <button className={styles.startButton} onClick={handleStart}>
                <span>GAME START</span>
                <span>➡️</span>
            </button>

            <button className={styles.albumButton} onClick={() => dispatch({ type: 'OPEN_ALBUM' })}>
                📖 ずかん
            </button>
        </div>
    );
};
