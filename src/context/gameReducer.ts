import type { GameState, ActionDef } from '../types';
import { calculateTick, calculateAction, calculateInteraction, removePinFeather, INITIAL_GAME_STATE } from '../utils/gameLogic';
import { CHARACTER_DATA } from '../data/CharacterData';
import { ITEM_DATA } from '../data/ItemData';

export type GameAction =
    | { type: 'TICK'; payload: number } // minutes
    | { type: 'ACTION'; payload: ActionDef }
    | { type: 'START_GAME'; payload: { characterId: string } }
    | { type: 'RESET' }
    | { type: 'LOAD'; payload: GameState }
    | { type: 'OPEN_SHOP' }
    | { type: 'PURCHASE_EGG' }
    | { type: 'EVOLVE' } // Evolve action
    | { type: 'MINIGAME_COMPLETE'; payload: { coins: number; happiness: number } }
    | { type: 'OPEN_ALBUM' }
    | { type: 'OPEN_ALBUM' }
    | { type: 'BACK_TO_TITLE' }
    | { type: 'INTERACT'; payload: import('../types').KakikakiPart }
    | { type: 'REMOVE_PIN_FEATHER'; payload: string }
    | { type: 'BUY_ITEM'; payload: string } // itemId
    | { type: 'EQUIP_ITEM'; payload: string } // itemId
    | { type: 'RETURN_FROM_SHOP' };

export const gameReducer = (state: GameState, action: GameAction): GameState => {
    switch (action.type) {
        case 'TICK':
            return {
                ...calculateTick(state, action.payload),
                lastTick: Date.now()
            };
        case 'ACTION':
            return calculateAction(state, action.payload);
        case 'START_GAME': {
            const character = CHARACTER_DATA[action.payload.characterId];
            if (!character) return state;

            return {
                ...state,
                scene: 'playing',
                currentCharacter: character,
                status: {
                    hp: character.baseStats.maxHp, // Initialize with base stats
                    hunger: character.baseStats.hunger,
                    happiness: character.baseStats.happiness,
                    cleanliness: character.baseStats.cleanliness,
                    age: 0
                },
                poops: [],
                unlockedCharacterIds: state.unlockedCharacterIds.includes(character.id)
                    ? state.unlockedCharacterIds
                    : [...state.unlockedCharacterIds, character.id],
                lastTick: Date.now()
            };
        }
        case 'OPEN_SHOP':
            return {
                ...state,
                scene: 'egg'
            };
        case 'PURCHASE_EGG':
            if (state.coins < 50) return state; // Should be handled in UI too
            return {
                ...state,
                coins: state.coins - 50,
                scene: 'hatching'
            };
        case 'EVOLVE': {
            if (!state.evolutionTargetId) return state;
            const nextChar = CHARACTER_DATA[state.evolutionTargetId];
            if (!nextChar) return state;

            return {
                ...state,
                currentCharacter: nextChar,
                isEvolving: false,
                evolutionTargetId: undefined,
                unlockedCharacterIds: state.unlockedCharacterIds.includes(nextChar.id)
                    ? state.unlockedCharacterIds
                    : [...state.unlockedCharacterIds, nextChar.id],
                status: {
                    ...state.status,
                    age: 0 // Reset age for the next stage
                }
            };
        }
        case 'RESET':
            return {
                ...INITIAL_GAME_STATE,
                coins: 100 // Reset coins to default
            };
        case 'LOAD':
            return {
                ...INITIAL_GAME_STATE,
                ...action.payload,
                unlockedCharacterIds: action.payload.unlockedCharacterIds || []
            };
        case 'MINIGAME_COMPLETE':
            return {
                ...state,
                coins: state.coins + action.payload.coins,
                status: {
                    ...state.status,
                    happiness: Math.min(100, state.status.happiness + action.payload.happiness)
                }
            };
        case 'OPEN_ALBUM':
            return { ...state, scene: 'album' };
        case 'BACK_TO_TITLE':
            return { ...state, scene: 'title' };
        case 'INTERACT':
            return calculateInteraction(state, action.payload).state;
        case 'REMOVE_PIN_FEATHER':
            return removePinFeather(state, action.payload);
        case 'BUY_ITEM': {
            const item = ITEM_DATA[action.payload];
            if (!item) return state;
            if (state.coins < item.price) return state;
            if (state.inventory?.includes(item.id)) return state; // Already owned

            return {
                ...state,
                coins: state.coins - item.price,
                inventory: [...(state.inventory || []), item.id]
            };
        }
        case 'EQUIP_ITEM': {
            const item = ITEM_DATA[action.payload];
            if (!item) return state;
            if (!state.inventory?.includes(item.id)) return state; // Must own it

            const nextRoom = { ...(state.currentRoom || { wallpaper: 'wallpaper_default', floor: 'floor_default', furniture: null }) };

            if (item.type === 'wallpaper') nextRoom.wallpaper = item.id;
            if (item.type === 'floor') nextRoom.floor = item.id;
            if (item.type === 'furniture') nextRoom.furniture = item.id;

            return {
                ...state,
                currentRoom: nextRoom
            };
        }
        case 'RETURN_FROM_SHOP':
            // If character exists, go back to playing. Else title.
            return {
                ...state,
                scene: state.currentCharacter ? 'playing' : 'title'
            };
        default:
            return state;
    }
};
