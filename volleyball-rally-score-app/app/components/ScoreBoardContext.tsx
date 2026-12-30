'use client';

import React, { createContext, useContext, useState, SetStateAction, useEffect} from "react";

interface ScoreBoardType {
    teamAScore: number,
    setTeamAScore: React.Dispatch<SetStateAction<number>>,
    teamBScore: number,
    setTeamBScore: React.Dispatch<SetStateAction<number>>,
    win: boolean,
    setWin: React.Dispatch<SetStateAction<boolean>>,
    setNum: number,
    setSetNum: React.Dispatch<SetStateAction<number>>,
};

const ScoreBoardContext = createContext<ScoreBoardType | undefined>(undefined);

export const ScoreBoardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [teamAScore, setTeamAScore] = useState<number>(0);
    const [teamBScore, setTeamBScore] = useState<number>(0);
    const [win, setWin] = useState<boolean>(false);
    const [setNum, setSetNum] = useState<number>(1);

    useEffect(() => {
        if ((teamAScore >= 25 && teamAScore - teamBScore > 1) || (teamBScore >= 25 && teamBScore - teamAScore > 1)) setWin(true);
        else setWin(false);
    }, [teamAScore, teamBScore])

    return (
        <ScoreBoardContext.Provider value={{teamAScore, teamBScore, setTeamAScore, setTeamBScore, win, setWin, setNum, setSetNum}}>
            <div className="w-full h-fit">
                { children }
            </div>
        </ScoreBoardContext.Provider>
    );
}

export const useScoreBoard = () => {
    const context = useContext(ScoreBoardContext);
    if (!context) {
        throw new Error('DarkMode must be used within a ProductPagesProvider');
    }
    return context;
};