'use client';
import Image from "next/image";

const LoadIn = () => {
    return (
        <>
            <div className="flex flex-col bg-transparent text-black fixed top-0 w-screen h-screen flex justify-center items-center text-xl gap-3 pointer-events-none">
                <Image
                    src={"/hinata_shake_boku.gif"}
                    width={2160}
                    height={1}
                    alt="Bokuto shaking hinata head after block out"    
                    className="object-cover lg:max-w-1/2 max-lg:rounded-xl overflow-hidden loading"
                    preload
                    unoptimized={true}
                />
            </div>
        </>
    )
};

export default LoadIn;