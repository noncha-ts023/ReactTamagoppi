import type { CharacterData } from '../types';

export const CHARACTER_DATA: CharacterData = {
    // -------------------------------------------------------------------------
    // Baby Stage (共通の幼年期)
    // -------------------------------------------------------------------------
    tamago_baby: {
        id: 'tamago_baby',
        name: 'タマゴちゃん',
        description: '生まれたての赤ちゃん',
        personality: '無垢',
        color: '#FFF9C4',
        rarity: 'common',
        spawnRate: 100, // 孵化時は必ずこれが選ばれるようにロジック側で調整が必要
        stage: 'baby',
        evolutionTime: 3, // 3分で進化
        evolutions: [
            // きげんが高いとネイチャー系へ
            { nextId: 'child_nature', requirements: { minHappiness: 80 } },
            // おなかがいっぱいだとシティ系へ
            { nextId: 'child_city', requirements: { minHunger: 80 } },
            // それ以外はダーク系へ
            { nextId: 'child_dark' }
        ],
        traits: {
            hungerDecayMultiplier: 1.5,     // お腹が減りやすい
            happinessDecayMultiplier: 1.5,  // 機嫌が悪くなりやすい
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 50, hunger: 100, happiness: 100, cleanliness: 100 }
    },

    // -------------------------------------------------------------------------
    // Child Stage (成長期: 3分岐)
    // -------------------------------------------------------------------------
    child_nature: {
        id: 'child_nature',
        name: 'はっぱちゃん',
        description: '自然が大好きな元気な子',
        personality: 'わんぱく',
        color: '#C8E6C9',
        rarity: 'common',
        spawnRate: 0,
        stage: 'child',
        evolutionTime: 5, // 5分で進化
        evolutions: [
            { nextId: 'pippi' }, { nextId: 'ruri' }, { nextId: 'lemon' },
            { nextId: 'ichigo' }, { nextId: 'mikan' }, { nextId: 'mint' }, { nextId: 'kabocha' }
        ],
        traits: {
            hungerDecayMultiplier: 1.2,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 80, hunger: 80, happiness: 80, cleanliness: 80 }
    },
    child_city: {
        id: 'child_city',
        name: 'リボンちゃん',
        description: 'オシャレに興味深々な子',
        personality: 'おしゃま',
        color: '#F8BBD0',
        rarity: 'common',
        spawnRate: 0,
        stage: 'child',
        evolutionTime: 5,
        evolutions: [
            { nextId: 'momo' }, { nextId: 'sakura' }, { nextId: 'sora' }, { nextId: 'ramune' }
        ],
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.2,
            cleanlinessDecayMultiplier: 0.8
        },
        baseStats: { maxHp: 80, hunger: 70, happiness: 90, cleanliness: 80 }
    },
    child_dark: {
        id: 'child_dark',
        name: 'スターちゃん',
        description: '夜更かしが得意な子',
        personality: '不思議',
        color: '#D1C4E9',
        rarity: 'common',
        spawnRate: 0,
        stage: 'child',
        evolutionTime: 5,
        evolutions: [
            { nextId: 'onyx' }, { nextId: 'sumire' }, { nextId: 'shiro' },
            { nextId: 'cocoa' }, { nextId: 'goma' }
        ],
        traits: {
            hungerDecayMultiplier: 0.8,
            happinessDecayMultiplier: 0.8,
            cleanlinessDecayMultiplier: 1.2
        },
        baseStats: { maxHp: 90, hunger: 70, happiness: 60, cleanliness: 90 }
    },

    // -------------------------------------------------------------------------
    // Adult Stage (既存16キャラクター)
    // -------------------------------------------------------------------------
    pippi: {
        id: 'pippi',
        name: 'ピッピ',
        description: '緑のセキセイインコ',
        personality: '活発・元気',
        color: '#4CAF50',
        rarity: 'common',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.5,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 80, happiness: 70, cleanliness: 70 }
    },
    ruri: {
        id: 'ruri',
        name: 'ルリ',
        description: '青のセキセイインコ',
        personality: '穏やか・甘えん坊',
        color: '#2196F3',
        rarity: 'common',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.5,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 80, cleanliness: 70 }
    },
    momo: {
        id: 'momo',
        name: 'モモ',
        description: 'ピンクのオカメインコ',
        personality: 'マイペース',
        color: '#E91E63',
        rarity: 'uncommon',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 0.5
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 70, cleanliness: 90 }
    },
    lemon: {
        id: 'lemon',
        name: 'レモン',
        description: '黄色のセキセイインコ',
        personality: '好奇心旺盛',
        color: '#FFEB3B',
        rarity: 'common',
        spawnRate: 7,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 75, happiness: 75, cleanliness: 75 }
    },
    onyx: {
        id: 'onyx',
        name: 'オニキス',
        description: '黒のセキセイインコ',
        personality: 'クール・ミステリアス',
        color: '#424242',
        rarity: 'rare',
        spawnRate: 5,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 0.8,
            happinessDecayMultiplier: 0.8,
            cleanlinessDecayMultiplier: 0.8
        },
        baseStats: { maxHp: 120, hunger: 80, happiness: 60, cleanliness: 80 }
    },
    ichigo: {
        id: 'ichigo',
        name: 'イチゴ',
        description: '赤の情熱的な鳥',
        personality: '情熱的',
        color: '#F44336',
        rarity: 'common',
        spawnRate: 7,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.5,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 80, happiness: 70, cleanliness: 70 }
    },
    mikan: {
        id: 'mikan',
        name: 'ミカン',
        description: 'オレンジの陽気な鳥',
        personality: '陽気',
        color: '#FF9800',
        rarity: 'common',
        spawnRate: 7,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 0.8,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 80, cleanliness: 70 }
    },
    sumire: {
        id: 'sumire',
        name: 'スミレ',
        description: '紫のミステリアスな鳥',
        personality: 'ミステリアス',
        color: '#9C27B0',
        rarity: 'rare',
        spawnRate: 5,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 0.9,
            happinessDecayMultiplier: 0.9,
            cleanlinessDecayMultiplier: 0.9
        },
        baseStats: { maxHp: 105, hunger: 75, happiness: 75, cleanliness: 75 }
    },
    sakura: {
        id: 'sakura',
        name: 'サクラ',
        description: '薄桜色の甘えん坊',
        personality: '甘えん坊',
        color: '#F8BBD0',
        rarity: 'uncommon',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.3,
            cleanlinessDecayMultiplier: 0.8
        },
        baseStats: { maxHp: 90, hunger: 70, happiness: 90, cleanliness: 80 }
    },
    shiro: {
        id: 'shiro',
        name: 'シロ',
        description: '真っ白で繊細な文鳥',
        personality: '繊細',
        color: '#ECEFF1',
        rarity: 'uncommon',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.1,
            cleanlinessDecayMultiplier: 1.5
        },
        baseStats: { maxHp: 95, hunger: 75, happiness: 65, cleanliness: 90 }
    },
    cocoa: {
        id: 'cocoa',
        name: 'ココア',
        description: '茶色のおっとりさん',
        personality: 'おっとり',
        color: '#795548',
        rarity: 'uncommon',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 0.8,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.1
        },
        baseStats: { maxHp: 110, hunger: 90, happiness: 70, cleanliness: 60 }
    },
    sora: {
        id: 'sora',
        name: 'ソラ',
        description: '水色の自由人',
        personality: '自由人',
        color: '#03A9F4',
        rarity: 'common',
        spawnRate: 7,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.2,
            happinessDecayMultiplier: 0.8,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 70, happiness: 85, cleanliness: 75 }
    },
    mint: {
        id: 'mint',
        name: 'ミント',
        description: 'ミントグリーンの爽やか系',
        personality: '爽やか',
        color: '#009688',
        rarity: 'common',
        spawnRate: 7,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.0
        },
        baseStats: { maxHp: 100, hunger: 75, happiness: 75, cleanliness: 75 }
    },
    goma: {
        id: 'goma',
        name: 'ゴマ',
        description: 'グレーの頑固な文鳥',
        personality: '頑固',
        color: '#607D8B',
        rarity: 'rare',
        spawnRate: 5,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.0,
            happinessDecayMultiplier: 1.3,
            cleanlinessDecayMultiplier: 0.7
        },
        baseStats: { maxHp: 120, hunger: 85, happiness: 50, cleanliness: 80 }
    },
    ramune: {
        id: 'ramune',
        name: 'ラムネ',
        description: '鮮やかな青のわんぱく鳥',
        personality: 'わんぱく',
        color: '#00BCD4',
        rarity: 'uncommon',
        spawnRate: 6,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.1,
            happinessDecayMultiplier: 1.4,
            cleanlinessDecayMultiplier: 1.2
        },
        baseStats: { maxHp: 110, hunger: 80, happiness: 90, cleanliness: 60 }
    },
    kabocha: {
        id: 'kabocha',
        name: 'カボチャ',
        description: '深いオレンジの食いしん坊',
        personality: '食いしん坊',
        color: '#FF6D00',
        rarity: 'uncommon',
        spawnRate: 5,
        stage: 'adult',
        traits: {
            hungerDecayMultiplier: 1.4,
            happinessDecayMultiplier: 1.0,
            cleanlinessDecayMultiplier: 1.1
        },
        baseStats: { maxHp: 110, hunger: 60, happiness: 80, cleanliness: 70 }
    }
};

export const ACTIONS: import('../types').ActionDef[] = [
    { id: 'feed', name: 'エサをあげる', icon: '🍎', cooldown: 30000 },
    { id: 'play', name: '遊ぶ', icon: '🎾', cooldown: 60000 },
    { id: 'clean', name: '掃除する', icon: '🧹', cooldown: 120000 },
    { id: 'sleep', name: '寝かせる', icon: '💤', cooldown: 300000 },
];
