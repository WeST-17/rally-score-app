'use client';
import { FaArrowRight, FaArrowLeft, FaCheck, FaXmark } from "react-icons/fa6";
import React, { useState } from "react";
import { useScoreBoard } from "./ScoreBoardContext";

const SetCount = () => {
    const { setNum, setSetNum } = useScoreBoard();
    const [touchPosition, setTouchPosition] = useState<number | null>(null);
    const [alertOpen, setAlertOpen] = useState<boolean>(false);

    const resetSets = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setAlertOpen(true);
    };

    const confirmReset = (x: boolean) => {
        if (x) setSetNum(1);
        setAlertOpen(false);
    }

    const plus = () => {
        setSetNum(setNum + 1);
    };

    const minus = () => {
        if (setNum > 1) setSetNum(setNum - 1);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        const touchDown = e.touches[0].clientX;
        setTouchPosition(touchDown);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        const touchDown = touchPosition

        if(touchDown === null) {
            return
        }

        const currentTouch = e.touches[0].clientX
        const diff = touchDown - currentTouch

        if (diff > 5) {
            minus();
        }

        if (diff < -5) {
            plus();
        }

        setTouchPosition(null)
    };

    return (
        <>
            <div className="p-1 relative gap-5 touch-none rounded-lg w-fit mx-auto text-stone-800 flex justify-center items-center z-3" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove}>
                <button className="bg-white/95" onClick={minus}><FaArrowLeft /></button>
                <div className="relative bg-white/95 h-12 w-12 rounded-lg flex flex-col justify-center items-center" onClick={resetSets}>
                    <span className="text-xl">{setNum}</span>
                </div>
                <button className="bg-white/90" onClick={plus}><FaArrowRight /></button>
            </div>
            <div className={`transition-all duration-200 fixed inset-0 bg-black/20 z-10 w-full h-full flex justify-center items-center ${alertOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <div className="bg-white/90 text-stone-900 rounded-xl w-fit h-fit flex flex-col justify-start items-center gap-5 p-10">
                    <p>reset set count?</p>
                    <section className="flex gap-10">
                        <button className="flex justify-center items-center h-10 w-10 border-stone-300 border-2 transition-all duration-300 active:border-stone-600" onClick={() => confirmReset(true)}><FaCheck /></button>
                        <button className="flex justify-center items-center h-10 w-10 border-stone-300 border-2 transition-all duration-300 active:border-stone-600" onClick={() => confirmReset(false)}><FaXmark /></button>
                    </section>
                </div>
            </div>
        </>
    )
};

export default SetCount;