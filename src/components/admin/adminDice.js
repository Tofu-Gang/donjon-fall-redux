import { playerColorsByKey } from "style-guide-donjon-fall/donjon";

/**
 * @param {Record<string, { id: string, owner: string, faceValue: number, coords: { q: number, r: number } }>} diceMap
 * @returns {Array<{ id: string, value: number, playerColor: string, row: number, col: number }>}
 */
export function listDiceForPanel(diceMap) {
    return Object.values(diceMap).map((die) => ({
        id: die.id,
        value: die.faceValue,
        playerColor: playerColorsByKey[die.owner]?.primary ?? "#888",
        row: die.coords.r,
        col: die.coords.q,
    }));
}

/**
 * @param {Record<string, { id: string, owner: string, faceValue: number, coords: { q: number, r: number } }>} diceMap
 * @param {string | null} selectedDieId
 */
export function selectedDieForEditor(diceMap, selectedDieId) {
    if (!selectedDieId) return null;
    const die = diceMap[selectedDieId];
    if (!die) return null;
    return {
        id: die.id,
        value: die.faceValue,
        playerColor: playerColorsByKey[die.owner]?.primary ?? "#888",
        row: die.coords.r,
        col: die.coords.q,
    };
}