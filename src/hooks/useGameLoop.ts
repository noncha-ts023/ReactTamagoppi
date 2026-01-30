import { useEffect } from 'react';
import { useGame } from '../context/GameContext';

const TICK_INTERVAL = 60000; // 1 minute

export const useGameLoop = () => {
    const { state, dispatch } = useGame();
    // const lastTickRef = useRef(state.lastTick);

    useEffect(() => {
        if (state.scene === 'gameover' || state.scene === 'title') return;

        const intervalId = setInterval(() => {
            // const now = Date.now();
            // Calculate elapsed minutes ensures we don't drift if the timer is imprecise
            // or if the tab was suspended but not fully unloaded
            // However, simpler approach for active tab is just fixed interval.
            // But robustness suggests checking date diff.

            // For this implementation, we simply tick 1 minute every 60s
            // assuming usePersistence handles the "tab closed" or "background throttling" case via reload.
            // But if tab is backgrounded and timer throttles, we might miss ticks.
            // Better to use delta time if possible, but spec says "1 minute interval ... tick(minutes)".

            dispatch({ type: 'TICK', payload: 1 });
        }, TICK_INTERVAL);

        return () => clearInterval(intervalId);
    }, [dispatch, state.scene]);
};
