import { grassTile1024 } from "style-guide-donjon-fall/donjon/textures";

/**
 * Full-screen grass background — matches ScreensPage PCLayout / GRASS_TEXTURE.desktop.
 */
export const GRASS_SCREEN_STYLE = {
    backgroundImage: `url(${grassTile1024})`,
    backgroundSize: "256px 256px",
    backgroundRepeat: "repeat",
};

/** VPCounter row header padding — ScreensPage MiniScoreHeader size="md". */
export const SCORE_HEADER_PADDING = "8px 8px 0";

/** ActionBar strip padding — ScreensPage MiniActionRow. */
export const ACTION_BAR_PADDING_BOTTOM = 6;
