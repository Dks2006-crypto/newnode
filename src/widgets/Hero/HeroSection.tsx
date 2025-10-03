import Image from "next/image";

export default function HeroSection(){
    return (
        <section id="Hero" className="py-10 pb-50">
            <div className="container mx-auto px-4">
                <div className="relative ">
                    <h1 className="text-[120px] text-center text-black md:text-[160px] leading-none font-extralight">Electronic</h1>


                    <div className="absolute left-0 top-95 flex gap-3">
                        <div className="w-10 h-10 border rounded-full border-black flex items-center justify-center"> <Image className="" src="/left.png" alt="" width={15} height={15} /> </div>
                        <div className="w-10 h-10 border rounded-full border-black flex items-center justify-center"> <Image className="" src="/right.png" alt="" width={15} height={15} /></div>
                    </div>


                    <div className=" absolute right-8 top-75 max-w-xs text-right">
                        <div className=" relative pr-30 inline-flex items-center gap-2 bg-gray-400 px-4 py-4 rounded-full placeholder">
                            <p className=" text-2xl rounded-full">4М+</p>
                            <div className="absolute top-2 right-2 w-[48px] h-[48px] bg-gray-100 rounded-full" />
                            <div className="absolute top-2 right-7  w-[48px] h-[48px] bg-gray-100 rounded-full" />
                            <div className="absolute top-2 right-12 w-[48px] h-[48px] bg-gray-100 rounded-full" />
                            <div className="absolute top-2 right-17 w-[48px] h-[48px] bg-gray-100 rounded-full" />

                        </div>
                        <p className="mt-4 text-sm text-gray-500">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat</p>
                    </div>
                </div>
            </div>
        </section>
    );
}