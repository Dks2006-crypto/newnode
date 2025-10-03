import Link from "next/link";
import {MENU_DATA} from "@/widgets/header";

interface Props {
    id?: string;
}


export const NavigationUi: React.FC<Props> = ({id}) => {
    return (
        <nav className="m-auto items-center flex justify-center gap-y-6 text-black" id={String(id)}>
            <menu className="flex items-center justify-center gap-x-4">
                {MENU_DATA.map((item,index) =>(
                    <li key={index} className="">
                        <Link href={item.href} className="duration-300 transition-colors hover:text-indigo-500">{item.label}</Link>
                    </li>
                ))}

            </menu>
        </nav>
    );
}