import type { Item } from '../types';

export const ITEM_DATA: Record<string, Item> = {
    // Wallpapers
    'wallpaper_default': {
        id: 'wallpaper_default',
        name: 'シンプルな壁',
        type: 'wallpaper',
        price: 0,
        assetUrl: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
        description: '初期装備の壁紙。'
    },
    'wallpaper_forest': {
        id: 'wallpaper_forest',
        name: '森のけしき',
        type: 'wallpaper',
        price: 200,
        assetUrl: 'linear-gradient(to bottom, #87CEEB 0%, #E0F7FA 100%)', // Placeholder: Blue sky
        description: 'マイナスイオンたっぷり。'
    },
    'wallpaper_space': {
        id: 'wallpaper_space',
        name: '宇宙',
        type: 'wallpaper',
        price: 500,
        assetUrl: 'linear-gradient(to bottom, #000033 0%, #330066 100%)', // Placeholder: Dark space
        description: '星がきらめく神秘的な空間。'
    },

    // Floors
    'floor_default': {
        id: 'floor_default',
        name: 'フローリング',
        type: 'floor',
        price: 0,
        assetUrl: 'rgba(255, 255, 255, 0.1)',
        description: '初期装備の床。'
    },
    'floor_grass': {
        id: 'floor_grass',
        name: '芝生',
        type: 'floor',
        price: 150,
        assetUrl: '#90EE90', // Light Green
        description: 'ふかふかの緑。'
    },

    // Furniture
    'furniture_perch': {
        id: 'furniture_perch',
        name: '止まり木',
        type: 'furniture',
        price: 300,
        assetUrl: 'perch.png', // Placeholder
        description: '鳥さんが休みやすい木。'
    }
};

export const INITIAL_INVENTORY: string[] = ['wallpaper_default', 'floor_default'];

export const INITIAL_ROOM = {
    wallpaper: 'wallpaper_default',
    floor: 'floor_default',
    furniture: null
};
