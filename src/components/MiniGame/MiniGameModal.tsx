import React, { useState, useEffect } from 'react';
import styles from './MiniGameModal.module.css';

interface MiniGameModalProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete: (result: { win: boolean; coins: number; happiness: number }) => void;
}

export const MiniGameModal: React.FC<MiniGameModalProps> = ({ isOpen, onClose, onComplete }) => {
    const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
    const [currentCard, setCurrentCard] = useState<number>(0);
    const [nextCard, setNextCard] = useState<number>(0);
    const [isWin, setIsWin] = useState<boolean>(false);

    useEffect(() => {
        if (isOpen && gameState === 'start') {
            startGame();
        }
    }, [isOpen]);

    const startGame = () => {
        setGameState('playing');
        setCurrentCard(Math.floor(Math.random() * 13) + 1);
        setNextCard(Math.floor(Math.random() * 13) + 1);
        setIsWin(false);
    };

    const handleGuess = (prediction: 'high' | 'low') => {
        const win =
            (prediction === 'high' && nextCard > currentCard) ||
            (prediction === 'low' && nextCard < currentCard);

        // Draw logic: if strict rules, draw is lose. Or retry? Let's make draw a lose for simplicity or treated as win?
        // Usually in High&Low, draw is lose for player.
        // Let's stick to strict: Same number = Lose (or just NOT Win).

        setIsWin(win);
        setGameState('result');

        // Rewards
        const coins = win ? 50 : 0;
        const happiness = win ? 30 : 10;

        // Dispatch result after a short delay so user sees the card
        setTimeout(() => {
            onComplete({ win, coins, happiness });
        }, 2000);
        // Note: onComplete usually closes modal or updates state. 
        // If we want to show result in modal, allow user to close manually.
        // Let's NOT auto-close. Wait for user to click Close/Retry?
        // But spec said "onComplete" might update global state.
        // Let's call onComplete but keep modal open? No, better to have a specific "Claim" button or just Close.
    };

    const handleClose = () => {
        onClose();
        setGameState('start'); // Reset for next time
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2 className={styles.title}>High & Low</h2>

                <div className={styles.gameArea}>
                    <div className={styles.cardContainer}>
                        <span>YOU</span>
                        <div className={styles.card}>
                            {currentCard}
                        </div>
                    </div>

                    <div className={styles.vs}>VS</div>

                    <div className={styles.cardContainer}>
                        <span>NEXT</span>
                        <div className={`${styles.card} ${gameState === 'playing' ? styles.hidden : ''}`}>
                            {gameState === 'playing' ? '?' : nextCard}
                        </div>
                    </div>
                </div>

                {gameState === 'playing' && (
                    <div className={styles.controls}>
                        <button
                            className={`${styles.button} ${styles.highBtn}`}
                            onClick={() => handleGuess('high')}
                        >
                            High ▲
                        </button>
                        <button
                            className={`${styles.button} ${styles.lowBtn}`}
                            onClick={() => handleGuess('low')}
                        >
                            Low ▼
                        </button>
                    </div>
                )}

                {gameState === 'result' && (
                    <div className={styles.result}>
                        {isWin ? (
                            <div className={styles.winText}>WIN! 🎉</div>
                        ) : (
                            <div className={styles.loseText}>LOSE... 😢</div>
                        )}
                        <div className={styles.reward}>
                            💰 +{isWin ? 50 : 0} | 🎵 +{isWin ? 30 : 10}
                        </div>
                        <button className={styles.closeBtn} onClick={handleClose}>
                            閉じる
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
