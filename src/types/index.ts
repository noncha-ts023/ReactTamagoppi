export type Scene = 'title' | 'egg' | 'hatching' | 'playing' | 'gameover' | 'album';

export interface BaseStats {
    maxHp: number;
    hunger: number;
    happiness: number;
    cleanliness: number;
}

export interface Traits {
    hungerDecayMultiplier: number;
    happinessDecayMultiplier: number;
    cleanlinessDecayMultiplier: number;
}

export type EvolutionStage = 'baby' | 'child' | 'adult';

export interface EvolutionRequirement {
    minHappiness?: number;
    minHunger?: number;
    minCleanliness?: number;
}

export interface Evolution {
    nextId: string;
    requirements?: EvolutionRequirement;
}

export interface Character {
    id: string;
    name: string;
    description: string;
    personality: string;
    color: string;
    rarity: 'common' | 'uncommon' | 'rare';
    spawnRate: number;
    stage: EvolutionStage;
    evolutionTime?: number; // minutes to evolve
    evolutions?: Evolution[];
    traits: Traits;
    baseStats: BaseStats;
}

export interface CharacterData {
    [key: string]: Character;
}

export interface GameStatus {
    hp: number;
    hunger: number;
    happiness: number;
    cleanliness: number;
    age: number; // minutes alive
}

export interface Poop {
    id: string;
    x: number;
    y: number;
}

export type ItemType = 'wallpaper' | 'floor' | 'furniture';

export interface Item {
    id: string;
    name: string;
    type: ItemType;
    price: number;
    assetUrl: string; // CSS background or Image URL
    description: string;
}

export interface RoomState {
    wallpaper: string; // ID (default: 'wallpaper_default')
    floor: string;     // ID (default: 'floor_default')
    furniture: string | null; // ID or null
}


export type KakikakiPart = 'head' | 'body' | 'bottom';

export interface PinFeather {
    id: string;
    x: number; // relative X position percentage
    y: number; // relative Y position percentage
}

export interface GameState {
    scene: Scene;
    coins: number;
    currentCharacter: Character | null;
    isEvolving?: boolean; // For evolution animation
    evolutionTargetId?: string; // ID of the character to evolve into
    status: GameStatus;
    poops: Poop[];
    pinFeathers: PinFeather[]; // Active pin feathers on head
    unlockedCharacterIds: string[];
    inventory: string[]; // List of owned item IDs
    currentRoom: RoomState;
    lastTick: number; // timestamp
}

export type ActionType = 'feed' | 'play' | 'clean' | 'sleep';

export interface ActionDef {
    id: ActionType;
    name: string;
    icon: string;
    cooldown: number;
}
