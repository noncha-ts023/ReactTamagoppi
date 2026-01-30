import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { calculateTick, calculateAction, INITIAL_GAME_STATE } from '../utils/gameLogic';
import { CHARACTER_DATA, ACTIONS } from '../data/CharacterData';
import type { GameState, Character } from '../types';

// Mock character for testing
const mockCharacter: Character = {
    ...CHARACTER_DATA.pippi, // Use Pippi as base
    traits: {
        hungerDecayMultiplier: 1.0,
        happinessDecayMultiplier: 1.0,
        cleanlinessDecayMultiplier: 1.0
    }
};

describe('Game Logic', () => {
    describe('calculateTick', () => {
        beforeEach(() => {
            vi.spyOn(Math, 'random').mockReturnValue(0.9); // Prevent random events
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        it('should decrease parameters based on time passage', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 100, happiness: 100, cleanliness: 100, age: 0 },
                poops: [],
                scene: 'playing'
            };

            // 10 minutes passed
            // Decrease: Hunger 10*1.0 = 10, Happiness 10*0.5 = 5, Cleanliness 10*0.33 = 3.3 -> 3 (floor/round?)
            // Requirement says: 
            // 1. Hunger: minutes * 1.0 * multiplier
            // 2. Happiness: minutes * 0.5 * multiplier
            // 3. Cleanliness: minutes * 0.33 * multiplier

            const nextState = calculateTick(initialState, 10);

            expect(nextState.status.hunger).toBe(90); // 100 - 10
            expect(nextState.status.happiness).toBe(95); // 100 - 5
            expect(nextState.status.cleanliness).toBeCloseTo(96.7, 1); // 100 - 3.3
        });

        it('should apply penalty when hunger is 0', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 0, happiness: 100, cleanliness: 100, age: 0 },
                poops: [],
                scene: 'playing'
            };

            // 10 minutes passed. HP decreases by 1.0 * minutes = 10
            const nextState = calculateTick(initialState, 10);
            expect(nextState.status.hp).toBe(90);
        });

        it('should apply penalty when happiness is 0', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 100, happiness: 0, cleanliness: 100, age: 0 },
                poops: [],
                scene: 'playing'
            };

            // 10 minutes passed. HP decreases by 1.0 * minutes = 10
            const nextState = calculateTick(initialState, 10);
            expect(nextState.status.hp).toBe(90);
        });

        it('should apply extra happiness decay penalty when cleanliness is 0', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 100, happiness: 100, cleanliness: 0, age: 0 },
                poops: [],
                scene: 'playing'
            };

            // 10 minutes passed. 
            // Normal Happiness Decay: 10 * 0.5 = 5
            // Extra Penalty: 10 * 0.5 = 5
            // Total Happiness Decay: 10
            const nextState = calculateTick(initialState, 10);
            expect(nextState.status.happiness).toBe(90);
        });

        it('should transition to gameover when HP reaches 0', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 5, hunger: 0, happiness: 100, cleanliness: 100, age: 0 }, // Will lose 10 HP
                poops: [],
                scene: 'playing'
            };
            const nextState = calculateTick(initialState, 10);
            expect(nextState.status.hp).toBe(0);
            expect(nextState.scene).toBe('gameover');
        });
    });

    describe('calculateAction', () => {
        it('should increase hunger when fed', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 50, happiness: 100, cleanliness: 100, age: 0 },
                poops: [],
                scene: 'playing'
            };
            const nextState = calculateAction(initialState, ACTIONS.find(a => a.id === 'feed')!);
            expect(nextState.status.hunger).toBe(80); // 50 + 30
        });

        it('should not exceed max values', () => {
            const initialState: GameState = {
                ...INITIAL_GAME_STATE,
                currentCharacter: mockCharacter,
                status: { hp: 100, hunger: 90, happiness: 90, cleanliness: 90, age: 0 },
                poops: [],
                scene: 'playing'
            };
            const nextState = calculateAction(initialState, ACTIONS.find(a => a.id === 'feed')!);
            expect(nextState.status.hunger).toBe(100);
        });
    });
});
