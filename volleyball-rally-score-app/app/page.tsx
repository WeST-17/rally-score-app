'use client';
import ScoreTemplate from "./components/ScoreTemplate";

export default function Home() {
  return (
    <div className=" rounded-lg flex flex-col flex-1 items-center justify-center font-sans bg-stone-300 dark:bg-black">
      <main className="flex w-full h-screen flex-col items-center justify-center">
        <ScoreTemplate />
      </main>
    </div>
  );
}
