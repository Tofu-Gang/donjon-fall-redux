import { Center, DonjonButton, Stack } from "style-guide-donjon-fall/donjon";
import { GRASS_SCREEN_STYLE } from "./gameScreenLayout.js";

/** Menu column width — matches style-guide MenuPage action panel. */
const MENU_ACTIONS_WIDTH = 260;

/**
 * Entry screen: choose normal play or admin tooling. Shown before GameProvider mounts.
 *
 * @param {{ onPlay?: () => void, onAdmin?: () => void }} props
 */
export default function MainMenu({ onPlay, onAdmin }) {
    return (
        <div className="min-h-screen w-full" style={GRASS_SCREEN_STYLE}>
            <Center minHeight="100vh" className="w-full">
                <Stack gap="sm" align="center" style={{ width: MENU_ACTIONS_WIDTH }}>
                    <DonjonButton type="button" variant="primary" size="md" fullWidth onClick={onPlay}>
                        Play
                    </DonjonButton>
                    <DonjonButton type="button" variant="default" size="md" fullWidth onClick={onAdmin}>
                        Admin
                    </DonjonButton>
                </Stack>
            </Center>
        </div>
    );
}