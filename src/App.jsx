import { useState } from "react";
import { GameProvider } from "./context/GameContext.jsx";
import GameView from "./components/GameView.jsx";
import MainMenu from "./components/MainMenu.jsx";
import mapData from "./maps/default.json";

/** @typedef {'menu' | 'play' | 'admin'} AppScreen */

/**
 * Application root: main menu first; play and admin screens mount on demand.
 */
export default function App() {
    /** @type {[AppScreen, import('react').Dispatch<import('react').SetStateAction<AppScreen>>]} */
    // eslint-disable-next-line no-unused-vars -- wire MainMenu onPlay/onAdmin to setScreen("play" | "admin")
    const [screen, setScreen] = useState("menu");

    if (screen === "menu") {
        return (
            <MainMenu
                onPlay={() => {}}
                onAdmin={() => {}}
            />
        );
    }

    if (screen === "play") {
        return (
            <GameProvider mapData={mapData} randomizeDice={false}>
                <GameView />
            </GameProvider>
        );
    }

    // screen === "admin" — GameAdminView (later)
    return null;
}