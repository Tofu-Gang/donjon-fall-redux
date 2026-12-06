import { AdminDieEditorBar } from "style-guide-donjon-fall/donjon";

/**
 * Admin die value / position editor — shown instead of ActionPanel while editing.
 *
 * @param {object} props
 * @param {NonNullable<ReturnType<import("./adminDice.js").selectedDieForEditor>>} props.selectedDie
 * @param {boolean} props.isPlacing
 * @param {(value: number) => void} props.onChangeValue
 * @param {() => void} props.onStartPlacing
 * @param {() => void} props.onCancelPlacing
 * @param {() => void} props.onDeselect
 */
export default function AdminBottomStrip({
    selectedDie,
    isPlacing,
    onChangeValue,
    onStartPlacing,
    onCancelPlacing,
    onDeselect,
}) {
    return (
        <AdminDieEditorBar
            die={selectedDie}
            isPlacing={isPlacing}
            onChangeValue={onChangeValue}
            onStartPlacing={onStartPlacing}
            onCancelPlacing={onCancelPlacing}
            onDeselect={onDeselect}
        />
    );
}