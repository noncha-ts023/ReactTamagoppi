import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import styles from './ShopScene.module.css';
import { ITEM_DATA } from '../../data/ItemData';

export const ShopScene: React.FC = () => {
    const { state, dispatch } = useGame();
    const [activeTab, setActiveTab] = useState<'egg' | 'interior'>('egg');

    // Egg Logic
    const EGG_PRICE = 50;
    const canAffordEgg = state.coins >= EGG_PRICE;
    const handlePurchaseEgg = () => {
        if (canAffordEgg) {
            dispatch({ type: 'PURCHASE_EGG' });
        }
    };

    // Item Logic
    const availableItems = Object.values(ITEM_DATA).filter(item =>
        !state.inventory?.includes(item.id) // Only show unowned items
    );

    const handlePurchaseItem = (itemId: string) => {
        dispatch({ type: 'BUY_ITEM', payload: itemId });
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.shopTitle}>ショップ</h2>
                <div className={styles.coinDisplay}>💰 {state.coins}</div>
                <button
                    className={styles.backButton}
                    onClick={() => dispatch({ type: 'RETURN_FROM_SHOP' })}
                >
                    戻る
                </button>
            </div>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tabButton} ${activeTab === 'egg' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('egg')}
                >
                    タマゴ
                </button>
                <button
                    className={`${styles.tabButton} ${activeTab === 'interior' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('interior')}
                >
                    インテリア
                </button>
            </div>

            <div className={styles.content}>
                {activeTab === 'egg' && (
                    <div className={styles.eggSection}>
                        <div className={styles.eggContainer}>
                            <div className={styles.eggEmoji}>🥚</div>
                        </div>
                        <div className={styles.info}>
                            <div>
                                <span className={styles.price}>{EGG_PRICE}</span>
                                <span className={styles.coinLabel}>コイン</span>
                            </div>
                        </div>
                        <button
                            className={styles.buyButton}
                            disabled={!canAffordEgg}
                            onClick={handlePurchaseEgg}
                        >
                            タマゴをかう
                        </button>
                    </div>
                )}

                {activeTab === 'interior' && (
                    <div className={styles.itemGrid}>
                        {availableItems.length === 0 ? (
                            <div className={styles.emptyMessage}>すべてのアイテムをもっています！</div>
                        ) : (
                            availableItems.map(item => {
                                const canAfford = state.coins >= item.price;
                                return (
                                    <div key={item.id} className={styles.itemCard}>
                                        <div className={styles.itemName}>{item.name}</div>
                                        <div className={styles.itemType}>{item.type === 'wallpaper' ? 'かべがみ' : item.type === 'floor' ? 'ゆか' : 'かぐ'}</div>
                                        <div className={styles.itemDesc}>{item.description}</div>
                                        <div className={styles.itemPrice}>💰 {item.price}</div>
                                        <button
                                            className={styles.buyItemButton}
                                            disabled={!canAfford}
                                            onClick={() => handlePurchaseItem(item.id)}
                                        >
                                            かう
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
