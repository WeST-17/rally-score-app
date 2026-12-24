'use client';
import { FaPlus, FaMinus } from "react-icons/fa6";
import React, { SetStateAction } from "react";
import { useSound } from "react-sounds";
import { useScoreBoard } from "./ScoreBoardContext";

interface ScoreTemplate {
    teamScore: number,
    setTeamScore: React.Dispatch<SetStateAction<number>>
}

const ScoreButton:React.FC<ScoreTemplate> = ( { teamScore, setTeamScore } ) => {
    const { play } = useSound('ui/keystroke_soft', {volume: 0.7});
    const { win } = useScoreBoard();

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

    return (
        <>
            <button className={`absolute bottom-0 left-0 right-0 bg-white/10 rounded-lg w-full h-1/4 text-5xl flex items-center justify-center ${win ? "opacity-50" : ""} ${teamScore <= 0 ? "opacity-10" : ""}`} onClick={() => minus(setTeamScore, teamScore)} disabled={teamScore <= 0}>
                <FaMinus size={20}/>
            </button>

            <button className={`absolute top-0 bg-white/10 rounded-lg w-full h-1/4 text-5xl flex items-center justify-center ${win ? "opacity-50" : ""} ${teamScore >= 99 ? "opacity-10" : ""}`} onClick={() => plus(setTeamScore, teamScore)} disabled={teamScore >= 99}>
                <FaPlus size={20}/>
            </button>
        </>
    )
};

export default ScoreButton;