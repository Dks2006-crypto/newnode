import Link from "next/link";
import {MENU_DATA} from "@/widgets/header";

interface Props {
    id?: string;
}

export const NavigationUi: React.FC<Props> = ({id}) => {
    return (
        <nav id={String(id)}>
            <menu className="">
                {MENU_DATA.map((item,index) =>(
                    <li key={index} className="">
                    <Link href={item.href}>{item.label}</Link>
                </li>
                ))}

            </menu>
        </nav>
    );
}