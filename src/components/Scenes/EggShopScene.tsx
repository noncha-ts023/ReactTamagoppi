import React from 'react';
import { useGame } from '../../context/GameContext';
import styles from './EggShopScene.module.css';

export const EggShopScene: React.FC = () => {
    const { state, dispatch } = useGame();
    const PRICE = 50;
    const canAfford = state.coins >= PRICE;

    const handlePurchase = () => {
        if (canAfford) {
            dispatch({ type: 'PURCHASE_EGG' });
        } else {
            alert('Not enough coins!');
        }
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.shopTitle}>タマゴショップ</h2>

            <div className={styles.eggContainer}>
                <div className={styles.eggEmoji}>🥚</div>
            </div>

            <div className={styles.info}>
                <div>
                    <span className={styles.price}>{PRICE}</span>
                    <span className={styles.coinLabel}>コイン</span>
                </div>
                <div className={styles.balance}>
                    所持コイン: {state.coins}
                </div>
            </div>

            <button
                className={styles.buyButton}
                disabled={!canAfford}
                onClick={handlePurchase}
            >
                こうにゅう
            </button>
        </div>
    );
};
