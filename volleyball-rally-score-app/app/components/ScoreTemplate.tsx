'use client';
import { useSound } from "react-sounds";
import { useEffect, useState } from "react";
import { useScoreBoard } from "./ScoreBoardContext";
import ScoreButton from "./ScoreButton";
import { FaArrowsRotate, FaArrowRightArrowLeft, FaCheck, FaXmark } from "react-icons/fa6";
import LoadIn from "./LoadIn";
import SetCount from "./SetCount";

const ScoreTemplate = () => {
    const { play } = useSound('ui/success_bling');
    const { teamAScore, teamBScore, win, setTeamAScore, setTeamBScore, setWin } = useScoreBoard();
    const [swapped, setSwapped] = useState<boolean>(false);
    const [mounted, setMounted] = useState<boolean>(false);
    const [alert, setAlert] = useState<boolean>(false);

    useEffect(() => {
        setTimeout(() => {
            setMounted(true)
        }, 1000)
        
    }, [])

    const confirmReset = (x: boolean) => {
        if (x) {
            setTeamAScore(0);
            setTeamBScore(0);
            setWin(false);
        }
        setAlert(false);
    };

    const reset = () => {
        setAlert(true);
    };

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
        <section className="absolute top-0 m-1 w-full rounded-lg overflow-hidden h-fit flex gap-1"><SetCount /></section>
        <div className={`relative w-full h-full flex justify-center items-center touch-none loading ${swapped ? "flex-row-reverse" : ""}`}>
            <section id="teamA" className={`rounded-lg overflow-hidden relative w-1/2 h-full flex flex-col justify-center items-center bg-red-900 border-1 border-transparent ${teamAScore >= 25 && teamAScore - teamBScore > 1 ? "border-white" : ""}`}>
                <div className="w-full h-full flex justify-center items-center">
                    <span className="relative w-full h-full text-center bg-transparent flex justify-center items-center" id="teamAScore" >{teamAScore}</span>
                </div>
                <div className="z-1 w-full h-fit text-xl flex justify-center items-center gap-2">
                    <ScoreButton teamScore={teamAScore} setTeamScore={setTeamAScore} />
                </div>
            </section>
            
            <button className="absolute z-2 bottom-1/4" onClick={() => setSwapped(prev => !prev)} aria-label="Swap team sides">
                <FaArrowRightArrowLeft size={25}/>
            </button>
            
            <section id="teamB" className={`rounded-lg overflow-hidden relative w-1/2 h-full flex flex-col justify-center items-center bg-sky-700 border-1 border-transparent ${teamBScore >= 25 && teamBScore - teamAScore > 1 ? "border-white" : ""}`}>
                <div className="w-full h-full flex justify-center items-center">
                    <span className="relative w-full h-full text-center bg-transparent flex justify-center items-center" id="teamBScore" >{teamBScore}</span>
                </div>
                <div className="z-1 w-full h-fit text-xl flex justify-center items-center gap-2">
                    <ScoreButton teamScore={teamBScore} setTeamScore={setTeamBScore} />
                </div>
            </section>

            <button className="z-2 transition-all duration-200 absolute bottom-8 w-fit h-fit text-sm rounded-lg flex justify-center items-center gap-2 border-1 border-white bg-white/10" onClick={reset}><FaArrowsRotate/>reset score</button>
        </div>

        <div className={`transition-all duration-200 fixed inset-0 bg-black/20 z-10 w-full h-full flex justify-center items-center ${alert ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <div className="bg-white/90 text-stone-900 rounded-xl w-fit h-fit flex flex-col justify-start items-center gap-5 p-10">
                <p>reset team scores?</p>
                <section className="flex gap-10">
                    <button className="flex justify-center items-center h-10 w-10 border-stone-300 border-2 transition-all duration-300 active:border-stone-600" onClick={() => confirmReset(true)}><FaCheck /></button>
                    <button className="flex justify-center items-center h-10 w-10 border-stone-300 border-2 transition-all duration-300 active:border-stone-600" onClick={() => confirmReset(false)}><FaXmark /></button>
                </section>
            </div>
        </div>
        </>
    )

};

export default ScoreTemplate;