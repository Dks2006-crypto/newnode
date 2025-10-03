import {Navigation} from "@/widgets/header";
import Image from "next/image";

interface Props {
    className?: string;

}

export const HeaderUi: React.FC<Props> = ({ className }) =>
{
    return (


        <header className="w-full py-6">
            <div className="container mx-auto flex items-center justify-between ">
                <div className="text-sm ml-2 font-medium">
                    <a href="#!" className={"text-black text-4xl"}>
                        <Image src="/Electronic.svg" alt="Hero banner" width={200} height={100} />
                    </a>
                </div>
                <Navigation />
                <div className="flex items-center gap-3">
                    <div className="flex align-center border border-black rounded-full py-1 px-1 pl-5">
                        <input  className="w-15 text-black" placeholder="search" type="text" />
                        <button className="flex p-2 bg-black rounded-full">
                            <Image src="/search.png" alt="Hero banner" width={25} height={25} />
                        </button>
                    </div>
                    <button aria-label="account" className="rounded-full border flex items-center justify-center">
                        <a className="flex p-3 bg-black rounded-full">
                            <Image src="/user.png" alt="Hero banner" width={20} height={20} />
                        </a>
                    </button>
                </div>
            </div>
        </header>
    );
}