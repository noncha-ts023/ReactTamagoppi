import React from 'react';
import { useGame } from '../../context/GameContext';
import { CHARACTER_DATA } from '../../data/CharacterData';
import styles from './AlbumScene.module.css';

// Import all images to map them (Same as PlayingScene)
// TODO: Consider moving image mapping to a shared utility or context to avoid duplication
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
import babyImg from '../../assets/sprites/tamago_baby.png';
import childNatureImg from '../../assets/sprites/child_nature.png';
import childCityImg from '../../assets/sprites/child_city.png';
import childDarkImg from '../../assets/sprites/child_dark.png';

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
    tamago_baby: babyImg,
    child_nature: childNatureImg,
    child_city: childCityImg,
    child_dark: childDarkImg,
};

export const AlbumScene: React.FC = () => {
    const { state, dispatch } = useGame();
    const { unlockedCharacterIds } = state;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>キャラクター図鑑</h1>

            <button
                className={styles.backButton}
                onClick={() => dispatch({ type: 'BACK_TO_TITLE' })}
            >
                ← もどる
            </button>

            <div className={styles.grid}>
                {Object.values(CHARACTER_DATA).map(char => {
                    const isUnlocked = unlockedCharacterIds.includes(char.id);

                    return (
                        <div key={char.id} className={styles.card}>
                            <img
                                src={CHAR_IMAGES[char.id]}
                                alt={char.name}
                                className={`${styles.image} ${!isUnlocked ? styles.locked : ''}`}
                            />
                            <div className={`${styles.name} ${!isUnlocked ? styles.unknown : ''}`}>
                                {isUnlocked ? char.name : '？？？'}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
