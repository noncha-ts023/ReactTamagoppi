import { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import type { GameState } from '../types';

const STORAGE_KEY = 'tamagoppi_v1';

export const usePersistence = () => {
    const { state, dispatch } = useGame();
    const [isLoaded, setIsLoaded] = useState(false);

    // Save state on change, or clear storage on reset
    useEffect(() => {
        if (isLoaded) {
            if (state.scene === 'title') {
                // リセット時（タイトル画面に戻った時）はlocalStorageをクリア
                localStorage.removeItem(STORAGE_KEY);
            } else {
                // ゲーム進行中はstateを保存
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            }
        }
    }, [state, isLoaded]);

    // Load state on mount
    useEffect(() => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            try {
                const parsedState: GameState = JSON.parse(savedData);

                // Offline progress
                const now = Date.now();
                const diffMs = now - parsedState.lastTick;
                const passedMinutes = Math.floor(diffMs / 60000);

                // Update state with offline progress
                // We dispatch LOAD first to set the base state
                dispatch({ type: 'LOAD', payload: parsedState });

                // Then immediately apply the tick if time has passed
                if (passedMinutes > 0 && parsedState.scene === 'playing') {
                    dispatch({ type: 'TICK', payload: passedMinutes });
                }
            } catch (error) {
                console.error('Failed to load save data:', error);
            }
        }
        setIsLoaded(true);
    }, [dispatch]);

    return isLoaded;
};
