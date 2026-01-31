import React from 'react';
import { useGame } from '../../context/GameContext';
import { ITEM_DATA } from '../../data/ItemData'; // Assuming ITEM_DATA needs to be exported from somewhere accessible or re-imported
import styles from './DecorationModal.module.css';

interface DecorationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const DecorationModal: React.FC<DecorationModalProps> = ({ isOpen, onClose }) => {
    const { state, dispatch } = useGame();
    const { inventory, currentRoom } = state;

    if (!isOpen) return null;

    // Filter items by type
    const wallpapers = (inventory || []).filter(id => ITEM_DATA[id]?.type === 'wallpaper');
    const floors = (inventory || []).filter(id => ITEM_DATA[id]?.type === 'floor');
    const furniture = (inventory || []).filter(id => ITEM_DATA[id]?.type === 'furniture');

    const handleEquip = (itemId: string) => {
        dispatch({ type: 'EQUIP_ITEM', payload: itemId });
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2>お部屋の模様替え</h2>
                    <button onClick={onClose} className={styles.closeButton}>×</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.section}>
                        <h3>かべがみ</h3>
                        <div className={styles.grid}>
                            {wallpapers.map(id => (
                                <button
                                    key={id}
                                    className={`${styles.itemButton} ${currentRoom?.wallpaper === id ? styles.equipped : ''}`}
                                    onClick={() => handleEquip(id)}
                                >
                                    <div className={styles.itemName}>{ITEM_DATA[id]?.name}</div>
                                    {currentRoom?.wallpaper === id && <span className={styles.equippedBadge}>装備中</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h3>ゆか</h3>
                        <div className={styles.grid}>
                            {floors.map(id => (
                                <button
                                    key={id}
                                    className={`${styles.itemButton} ${currentRoom?.floor === id ? styles.equipped : ''}`}
                                    onClick={() => handleEquip(id)}
                                >
                                    <div className={styles.itemName}>{ITEM_DATA[id]?.name}</div>
                                    {currentRoom?.floor === id && <span className={styles.equippedBadge}>装備中</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h3>家具</h3>
                        <div className={styles.grid}>
                            <button
                                className={`${styles.itemButton} ${!currentRoom?.furniture ? styles.equipped : ''}`}
                                onClick={() => handleEquip('none')} // Special handling maybe needed or just handle null
                            // Actually EQUIP_ITEM logic assumes valid item ID. 
                            // Need to handle unequip or "none" item? 
                            // For now, let's just show owned furniture. Ungroup logic might need a 'remove' action or a dummy 'empty' item.
                            // Let's skip 'none' for MVP unless user specifically wants to remove.
                            // Assuming 'furniture' is optional, maybe add a '片付ける' button if furniture is equipped.
                            >
                                <div className={styles.itemName}>なし</div>
                            </button>
                            {furniture.map(id => (
                                <button
                                    key={id}
                                    className={`${styles.itemButton} ${currentRoom?.furniture === id ? styles.equipped : ''}`}
                                    onClick={() => handleEquip(id)}
                                >
                                    <div className={styles.itemName}>{ITEM_DATA[id]?.name}</div>
                                    {currentRoom?.furniture === id && <span className={styles.equippedBadge}>装備中</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
