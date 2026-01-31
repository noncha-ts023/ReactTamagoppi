import type { GameState, ActionDef, Character, GameStatus } from '../types';


export const INITIAL_GAME_STATE: GameState = {
    scene: 'title',
    coins: 100,
    currentCharacter: null,
    status: {
        hp: 100,
        hunger: 100,
        happiness: 100,
        cleanliness: 100,
        age: 0
    },
    poops: [],
    pinFeathers: [],
    unlockedCharacterIds: [],
    inventory: ['wallpaper_default', 'floor_default'],
    currentRoom: {
        wallpaper: 'wallpaper_default',
        floor: 'floor_default',
        furniture: null
    },
    lastTick: Date.now()
};

const checkEvolution = (character: Character, status: GameStatus): string | null => {
    // 1. Check if enough time has passed
    // evolutionTime is in minutes. status.age is in minutes.
    if (!character.evolutionTime || status.age < character.evolutionTime) {
        return null;
    }

    // 2. Check if there are evolution paths
    if (!character.evolutions || character.evolutions.length === 0) {
        return null;
    }

    // 3. Find matching evolution
    for (const evo of character.evolutions) {
        // If no requirements, it matches (default path)
        if (!evo.requirements) {
            return evo.nextId;
        }

        const { minHappiness, minHunger, minCleanliness } = evo.requirements;

        // Check conditions
        if (minHappiness !== undefined && status.happiness < minHappiness) continue;
        if (minHunger !== undefined && status.hunger < minHunger) continue;
        if (minCleanliness !== undefined && status.cleanliness < minCleanliness) continue;

        return evo.nextId;
    }

    return null;
};

export const calculateTick = (state: GameState, minutes: number): GameState => {
    if (!state.currentCharacter || state.scene === 'gameover') return state;

    // Skip if already evolving
    if (state.isEvolving) return state;

    const { traits } = state.currentCharacter;
    let { hp, hunger, happiness, cleanliness, age } = state.status;
    let { poops } = state;

    // 0. Poop Generation (20% chance per tick if less than 5)
    if (poops.length < 5 && Math.random() < 0.2) {
        poops = [
            ...poops,
            {
                id: `poop-${Date.now()}`,
                x: Math.random() * 80 + 10, // 10-90% width
                y: Math.random() * 20 + 70  // 70-90% height (bottom area)
            }
        ];
    }

    // 0.5. Pin Feather Generation (10% chance per tick if less than 3, only for Child/Adult)
    // Only if character exists and is not baby (assuming Baby doesn't molt or simple logic for now)
    // Let's allow for everyone for simplicity or check stage if available.
    let { pinFeathers } = state;
    // Initialize if undefined (migration safety)
    if (!pinFeathers) pinFeathers = [];

    if (pinFeathers.length < 3 && Math.random() < 0.1) {
        pinFeathers = [
            ...pinFeathers,
            {
                id: `pin-${Date.now()}`,
                x: Math.random() * 40 + 30, // 30-70% width (More centered)
                y: Math.random() * 20 + 15  // 15-35% height (Lowered to avoid floating)
            }
        ];
    }

    // 1. Decrease Parameters
    const hungerDecay = minutes * 1.0 * traits.hungerDecayMultiplier;
    const happinessDecay = minutes * 0.5 * traits.happinessDecayMultiplier;

    // Poop penalty: +50% decay per poop
    const poopPenalty = 1 + (poops.length * 0.5);
    const cleanlinessDecay = minutes * 0.33 * traits.cleanlinessDecayMultiplier * poopPenalty;

    hunger = Math.max(0, hunger - hungerDecay);
    happiness = Math.max(0, happiness - happinessDecay);
    cleanliness = Math.max(0, cleanliness - cleanlinessDecay);

    // Increase age
    age = (age || 0) + minutes;

    // 2. Apply Penalties
    if (hunger === 0 || happiness === 0) {
        hp = Math.max(0, hp - (minutes * 1.0));
    }

    if (cleanliness === 0) {
        happiness = Math.max(0, happiness - (minutes * 0.5));
    }

    // 3. Game Over Check
    let nextScene: import('../types').Scene = state.scene;
    if (hp === 0) {
        nextScene = 'gameover';
    }

    // 4. Evolution Check
    let isEvolving = false;
    let evolutionTargetId: string | undefined = undefined;

    if (nextScene !== 'gameover') {
        const nextId = checkEvolution(state.currentCharacter, { hp, hunger, happiness, cleanliness, age });
        if (nextId) {
            isEvolving = true;
            evolutionTargetId = nextId;
        }
    }

    return {
        ...state,
        scene: nextScene,
        isEvolving,
        evolutionTargetId,
        status: {
            hp,
            hunger,
            happiness,
            cleanliness,
            age
        },
        poops,
        pinFeathers
    };
};

export const calculateAction = (state: GameState, action: ActionDef): GameState => {
    if (!state.currentCharacter || state.scene === 'gameover') return state;

    let { hp, hunger, happiness, cleanliness, age } = state.status;
    let { poops } = state;

    switch (action.id) {
        case 'feed':
            hunger = Math.min(100, hunger + 30);
            break;
        case 'play':
            happiness = Math.min(100, happiness + 20);
            break;
        case 'clean':
            cleanliness = Math.min(100, cleanliness + 40);
            // Clean all poops
            poops = [];
            // Maximize cleanliness if cleaned ? Or just +40?
            // "cleanliness is restored to max" in req
            cleanliness = 100;
            break;
        case 'sleep':
            hp = Math.min(100, hp + 10);
            hunger = Math.min(100, hunger + 5);
            happiness = Math.min(100, happiness + 5);
            cleanliness = Math.min(100, cleanliness + 5);
            break;
    }

    return {
        ...state,
        status: {
            hp,
            hunger,
            happiness,
            cleanliness,
            age
        },
        poops
    };
};

export const calculateInteraction = (state: GameState, part: import('../types').KakikakiPart): { state: GameState, reaction: 'happy' | 'angry' | 'normal' } => {
    if (!state.currentCharacter || state.scene === 'gameover') return { state, reaction: 'normal' };

    let { happiness } = state.status;
    let reaction: 'happy' | 'angry' | 'normal' = 'normal';

    switch (part) {
        case 'head':
            // Happiness UP
            happiness = Math.min(100, happiness + 5);
            reaction = 'happy';
            break;
        case 'body':
            // Back/Body -> Angry or stressed
            reaction = 'angry';
            break;
        case 'bottom':
            // Beak/Feet -> Playful or Normal
            happiness = Math.min(100, happiness + 1);
            reaction = 'normal';
            break;
    }

    return {
        state: {
            ...state,
            status: {
                ...state.status,
                happiness
            }
        },
        reaction
    };
};

export const removePinFeather = (state: GameState, featherId: string): GameState => {
    let { happiness } = state.status;
    // Huge bonus for pin feather
    happiness = Math.min(100, happiness + 15);

    const pinFeathers = (state.pinFeathers || []).filter(p => p.id !== featherId);

    return {
        ...state,
        status: {
            ...state.status,
            happiness
        },
        pinFeathers
    };
};
