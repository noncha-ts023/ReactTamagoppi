import React, { useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { ACTIONS } from '../../data/CharacterData';
import type { ActionDef } from '../../types';
import styles from './PlayingScene.module.css';
import { MiniGameModal } from '../MiniGame';
import { KakikakiOverlay } from '../Interaction/KakikakiOverlay';
import { DecorationModal } from '../Decoration/DecorationModal';
import { ITEM_DATA } from '../../data/ItemData';
import type { KakikakiPart } from '../../types';

// Import character images - 全16体のキャラクター画像
import pippiImg from '../../assets/sprites/pippi.png';
import ruriImg from '../../assets/sprites/ruri.png';
import momoImg from '../../assets/sprites/momo.png';
import lemonImg from '../../assets/sprites/lemon.png';
import onyxImg from '../../assets/sprites/onyx.png';
import ichigoImg from '../../assets/sprites/ichigo.png';
import mikanImg from '../../assets/sprites/mikan.png';
import sumireImg from '../../assets/sprites/sumire.png';
import sakuraImg from '../../assets/sprites/sakura.png';
import shiroImg from '../../assets/sprites/shiro.png';
import cocoaImg from '../../assets/sprites/cocoa.png';
import soraImg from '../../assets/sprites/sora.png';
import mintImg from '../../assets/sprites/mint.png';
import gomaImg from '../../assets/sprites/goma.png';
import ramuneImg from '../../assets/sprites/ramune.png';
import kabochaImg from '../../assets/sprites/kabocha.png';
import poopImg from '../../assets/sprites/poop.png';

// New Evolution Images
import babyImg from '../../assets/sprites/tamago_baby.png';
import childNatureImg from '../../assets/sprites/child_nature.png';
import childCityImg from '../../assets/sprites/child_city.png';
import childDarkImg from '../../assets/sprites/child_dark.png';

// キャラクターIDと画像のマッピング
const CHAR_IMAGES: Record<string, string> = {
    pippi: pippiImg,
    ruri: ruriImg,
    momo: momoImg,
    lemon: lemonImg,
    onyx: onyxImg,
    ichigo: ichigoImg,
    mikan: mikanImg,
    sumire: sumireImg,
    sakura: sakuraImg,
    shiro: shiroImg,
    cocoa: cocoaImg,
    sora: soraImg,
    mint: mintImg,
    goma: gomaImg,
    ramune: ramuneImg,
    kabocha: kabochaImg,
    // Evolution Forms
    tamago_baby: babyImg,
    child_nature: childNatureImg,
    child_city: childCityImg,
    child_dark: childDarkImg,
};

const StatusBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
    <div className={styles.statusBar}>
        <div className={styles.labelRow}>
            <span>{label}</span>
            <span>{Math.round(value)}%</span>
        </div>
        <div className={styles.barContainer}>
            <div
                className={styles.barFill}
                style={{ width: `${Math.max(0, Math.min(100, value))}%`, backgroundColor: color }}
            />
        </div>
    </div>
);

export const PlayingScene: React.FC = () => {
    const { state, dispatch } = useGame();
    const { status, currentCharacter } = state;
    const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
    const [isMiniGameOpen, setIsMiniGameOpen] = useState(false);
    const [isDecorationOpen, setIsDecorationOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = Date.now();
            setCooldowns(prev => {
                const next = { ...prev };
                let changed = false;
                Object.keys(next).forEach(key => {
                    if (next[key] <= now) {
                        delete next[key];
                        changed = true;
                    }
                });
                return changed ? next : prev;
            });
        }, 100);
        return () => clearInterval(timer);
    }, []);

    // Evolution Effect
    useEffect(() => {
        if (state.isEvolving) {
            const timer = setTimeout(() => {
                dispatch({ type: 'EVOLVE' });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [state.isEvolving, dispatch]);

    if (!currentCharacter) return <div>Loading...</div>;

    const handleAction = (action: ActionDef) => {
        if (cooldowns[action.id]) return;

        dispatch({ type: 'ACTION', payload: action });

        // Set cooldown
        setCooldowns(prev => ({
            ...prev,
            [action.id]: Date.now() + action.cooldown
        }));
    };

    const getCooldownProgress = (actionId: string, duration: number) => {
        const end = cooldowns[actionId];
        if (!end) return 0;
        const remaining = end - Date.now();
        return Math.max(0, Math.min(100, (remaining / duration) * 100));
    };

    const handleMiniGameComplete = (result: { win: boolean; coins: number; happiness: number }) => {
        dispatch({ type: 'MINIGAME_COMPLETE', payload: result });
    };

    const handleInteract = (part: KakikakiPart) => {
        dispatch({ type: 'INTERACT', payload: part });
    };

    const handleRemovePinFeather = (id: string) => {
        dispatch({ type: 'REMOVE_PIN_FEATHER', payload: id });
    };

    return (
        <div
            className={styles.container}
            style={{
                background: state.currentRoom?.wallpaper
                    ? ITEM_DATA[state.currentRoom.wallpaper]?.assetUrl
                    : undefined
            }}
        >
            <div className={styles.characterSection}>
                <div className={styles.characterWrapper}>
                    <img
                        src={CHAR_IMAGES[currentCharacter.id]}
                        alt={currentCharacter.name}
                        className={`${styles.characterImage} ${state.isEvolving ? styles.evolving : ''}`}
                    />
                    {state.isEvolving && (
                        <div className={styles.evolutionOverlay}>
                            <div className={styles.evolutionText}>進化中...！</div>
                        </div>
                    )}
                    <KakikakiOverlay
                        pinFeathers={state.pinFeathers || []}
                        onInteract={handleInteract}
                        onRemovePinFeather={handleRemovePinFeather}
                        reaction={null} // We could pass result if we tracked it, but for now local feedback is enough
                    />
                </div>

                {/* Poops kept outside wrapper to stay on screen coordinates */}
                {state.poops?.map(poop => (
                    <img
                        key={poop.id}
                        src={poopImg}
                        alt="poop"
                        className={styles.poop}
                        style={{ left: `${poop.x}%`, top: `${poop.y}%` }}
                    />
                ))}
            </div>

            <div
                className={styles.statusSection}
                style={{
                    borderTopColor: state.currentRoom?.floor
                        ? ITEM_DATA[state.currentRoom.floor]?.assetUrl // If using color as border
                        : undefined
                    // Note: Floor usually implies the bottom area of the character section or the background of status section?
                    // Spec said "floor design". Let's apply it as background-color or border of statusSection if mobile, 
                    // or maybe bottom part of characterSection.
                    // Let's apply to statusSection background for now if it's a color/pattern.
                }}
            >
                {/* Coin Display */}
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(255,255,255,0.2)',
                    padding: '0.5rem 1rem',
                    borderRadius: '99px',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                }}>
                    <span>💰</span>
                    <span>{state.coins}</span>
                </div>

                <h2 style={{ textAlign: 'center' }}>{currentCharacter.name}</h2>

                <StatusBar label="げんき" value={status.hp} color="var(--color-danger)" />
                <StatusBar label="おなか" value={status.hunger} color="var(--color-warning)" />
                <StatusBar label="きげん" value={status.happiness} color="var(--color-secondary)" />
                <StatusBar label="せいけつ" value={status.cleanliness} color="var(--color-accent)" />

                <div className={styles.actionsGrid}>
                    {ACTIONS.map(action => (
                        <button
                            key={action.id}
                            className={styles.actionButton}
                            onClick={() => handleAction(action)}
                            disabled={!!cooldowns[action.id]}
                        >
                            <span className={styles.actionIcon}>{action.icon}</span>
                            <span className={styles.actionName}>{action.name}</span>
                            {cooldowns[action.id] && (
                                <div
                                    className={styles.cooldownOverlay}
                                    style={{ height: `${getCooldownProgress(action.id, action.cooldown)}%` }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                <button
                    className={styles.miniGameButton}
                    onClick={() => setIsMiniGameOpen(true)}
                >
                    🎮 ミニゲーム (High & Low)
                </button>

                <button
                    className={styles.miniGameButton}
                    style={{ marginTop: '0.5rem', background: 'var(--color-accent)', color: '#333' }}
                    onClick={() => setIsDecorationOpen(true)}
                >
                    🎨 もようがえ
                </button>

                <button
                    className={styles.resetButton}
                    onClick={() => {
                        if (window.confirm('本当に最初からやり直しますか？\n（現在のデータは全て削除されます）')) {
                            dispatch({ type: 'RESET' });
                        }
                    }}
                >
                    <span>🔄</span> 最初からやり直す
                </button>
            </div>

            {isMiniGameOpen && (
                <MiniGameModal
                    isOpen={isMiniGameOpen}
                    onClose={() => setIsMiniGameOpen(false)}
                    onComplete={handleMiniGameComplete}
                />
            )}

            {isDecorationOpen && (
                <DecorationModal
                    isOpen={isDecorationOpen}
                    onClose={() => setIsDecorationOpen(false)}
                />
            )}
        </div>
    );
};
