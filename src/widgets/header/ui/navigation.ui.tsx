import Link from "next/link";
import {MENU_DATA, MINI_MENU_DATA} from "@/widgets/header";

interface Props {
    id?: string;
}

export const NavigationUi: React.FC<Props> = ({id}) => {
    return (
        <nav className="m-auto max-w-full items-center grid justify-center gap-y-6" id={String(id)}>
            <menu className="flex items-center justify-end gap-x-4">
                {MENU_DATA.map((item,index) =>(
                    <li key={index} className="">
                        <Link href={item.href} className="duration-300 transition-colors hover:text-indigo-500">{item.label}</Link>
                    </li>
                ))}

            </menu>
            <menu className="flex items-center justify-between gap-x-4">
                {MINI_MENU_DATA.map((item,index) =>(
                    <li key={index} className="">
                        <Link href={item.href} className="duration-300 transition-colors hover:text-indigo-500">{item.label}</Link>
                    </li>
                ))}

            </menu>
        </nav>
    );
}