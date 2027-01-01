'use client';
import { FaPlus, FaMinus } from "react-icons/fa6";
import React, { SetStateAction, useState } from "react";
import { useSound } from "react-sounds";
import { useScoreBoard } from "./ScoreBoardContext";

interface ScoreTemplate {
    teamScore: number,
    setTeamScore: React.Dispatch<SetStateAction<number>>,
}

const ScoreButton:React.FC<ScoreTemplate> = ( { teamScore, setTeamScore } ) => {
    const { play } = useSound('ui/keystroke_soft', {volume: 0.7});
    const { win } = useScoreBoard();
    const [touchPosition, setTouchPosition] = useState<number | null>(null);

    const plus = (x: React.Dispatch<SetStateAction<number>>, score: number) => {
        play();
        const curr = score + 1;
        if (curr < 100) x(curr);
    };

    const minus = (x: React.Dispatch<SetStateAction<number>>, score: number) => {
        play();
        const curr = score - 1;
        if (score > 0) x(curr);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        const touchDown = e.touches[0].clientY;
        setTouchPosition(touchDown);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        const touchDown = touchPosition

        if(touchDown === null) {
            return
        }

        const currentTouch = e.touches[0].clientY;
        const diff = touchDown - currentTouch;

        if (diff < -5) {
            minus(setTeamScore, teamScore);
        }

        if (diff > 5) {
            plus(setTeamScore, teamScore);
        }

        setTouchPosition(null);
    };

    return (
        <>
            <div className="absolute top-0 w-full h-full" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove}>
            <button className={`absolute bottom-0 w-full h-1/2 text-5xl flex items-end justify-center ${win ? "opacity-50" : ""} ${teamScore <= 0 ? "opacity-10" : ""}`} onClick={() => minus(setTeamScore, teamScore)} disabled={teamScore >= 99 || (touchPosition! < 5 && touchPosition! > -5)}>
                <FaMinus className="m-5" size={20}/> 
            </button>

            <button className={`absolute top-0 w-full h-1/2 text-5xl flex items-start justify-center ${win ? "opacity-50" : ""} ${teamScore >= 99 ? "opacity-10" : ""}`} onClick={() => plus(setTeamScore, teamScore)} disabled={teamScore >= 99 || (touchPosition! < 5 && touchPosition! > -5)}>
                <FaPlus className="m-5" size={20}/>
            </button>
            </div>
        </>
    )
};

export default ScoreButton;