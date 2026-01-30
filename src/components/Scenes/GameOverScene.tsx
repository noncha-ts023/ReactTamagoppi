import React from 'react';
import { useGame } from '../../context/GameContext';
import styles from './GameOverScene.module.css';

export const GameOverScene: React.FC = () => {
    const { dispatch } = useGame();

    const handleRestart = () => {
        dispatch({ type: 'RESET' });
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.gameOverTitle}>ゲームオーバー</h1>
            <div className={styles.tombstone}>🪦</div>
            <p className={styles.message}>
                たまごっぴは星になりました...
                <br />
                また新しい命を育てましょう。
            </p>

            <button className={styles.restartButton} onClick={handleRestart}>
                リスタート
            </button>
        </div>
    );
};
