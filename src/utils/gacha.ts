import { CHARACTER_DATA } from '../data/CharacterData';

export const drawCharacter = (): string => {
    const characters = Object.values(CHARACTER_DATA);
    const totalWeight = characters.reduce((sum, char) => sum + char.spawnRate, 0);

    let random = Math.random() * totalWeight;

    for (const char of characters) {
        random -= char.spawnRate;
        if (random < 0) {
            return char.id;
        }
    }

    return characters[0].id; // Fallback to first char (Pippi)
};
