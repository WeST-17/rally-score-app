'use client';
import { useSound } from "react-sounds";
import React, { SetStateAction, useEffect, useState } from "react";
import { useScoreBoard } from "./ScoreBoardContext";
import ScoreButton from "./ScoreButton";
import { FaArrowsRotate } from "react-icons/fa6";
import LoadIn from "./LoadIn";

const ScoreTemplate = () => {
    const { play } = useSound('ui/success_bling');
    const { teamAScore, teamBScore, win, setTeamAScore, setTeamBScore, setWin } = useScoreBoard();
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setTimeout(() => {
            setMounted(true)
        }, 1200)
        
    }, [])

    const reset = () => {
        setTeamAScore(0);
        setTeamBScore(0);
        setWin(false);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, setTeamScore: React.Dispatch<SetStateAction<number>>) => {
        const parsed = parseInt(e.target.value.slice(-2), 10) // check that user input is a number. input type number also checks for this, but misses -, ., and e
        const score = Number.isNaN(parsed) ? 0 : Math.abs(parsed)
        e.target.value = String(score)
        setTeamScore(score)
    }

    useEffect(() => {
        if (win) {
            if (teamAScore >= 25 && teamAScore - teamBScore > 1) play();
            if (teamBScore >= 25 && teamBScore - teamAScore > 1) play();
        };
    }, [win])

    if (!mounted || typeof(window) === "undefined") {
        return <LoadIn />
    }
    
    return (
        <>
        <div className="relative w-full h-full flex justify-center items-center gap-1 touch-none">
            <section id="teamA" className={`overflow-hidden relative w-1/2 h-full rounded-r-xl flex flex-col justify-center items-center bg-stone-400 dark:bg-red-500/30 outline-4 outline-transparent ${teamAScore >= 25 && teamAScore - teamBScore > 1 ? "outline-white" : ""}`}>
                <div className="w-full h-full text-[10rem] flex justify-center items-center">
                    <input className="relative -top-4 w-full h-full text-center bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" id="teamAScore" type="number" value={teamAScore} min={0} max={99} onFocus={(e) => {e.target.select()}} onContextMenu={(e) => e.preventDefault()} onChange={(e) => handleChange(e, setTeamAScore)} inputMode="numeric"/>
                </div>
                <div className="z-1 w-full h-fit text-xl flex justify-center items-center gap-2">
                    <ScoreButton teamScore={teamAScore} setTeamScore={setTeamAScore} />
                </div>
            </section>
            
            <section className={`z-2 bg-white text-black p-2 rounded-xl absolute w-fit h-fit flex justify-center items-center ${win ? "" : "hidden"} ${teamAScore > teamBScore ? "text-red-800" : "text-sky-800"}`}>{teamAScore > teamBScore ? "Red Team Won" : "Blue Team Won"}</section>

            <section id="teamB" className={`overflow-hidden relative w-1/2 h-full rounded-l-xl flex flex-col justify-center items-center bg-stone-800 text-white dark:bg-sky-500/30 outline-4 outline-transparent ${teamBScore >= 25 && teamBScore - teamAScore > 1 ? "outline-white" : ""}`}>
                <div className="w-full h-full text-[12rem] flex justify-center items-center">
                    <input className="relative -top-4 w-full h-full text-center bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" id="teamBScore" type="number" value={teamBScore} min={0} max={99} onFocus={(e) => e.target.select()} onContextMenu={(e) => e.preventDefault()} onChange={(e) => handleChange(e, setTeamBScore)} inputMode="numeric"/>
                </div>
                <div className="z-1 w-full h-fit text-xl flex justify-center items-center gap-2">
                    <ScoreButton teamScore={teamBScore} setTeamScore={setTeamBScore} />
                </div>
            </section>
            <button className="z-2 outline-1 outline-white bg-white/50 hover:bg-white transition-all duration-200 absolute top-0 left-0 w-12 h-12 text-xl rounded-full flex justify-center items-center m-1" onClick={reset}><FaArrowsRotate /></button>
        </div>
        </>
    )

};

export default ScoreTemplate;