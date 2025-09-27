import {Navigation} from "@/widgets/header";

interface Props {
    className?: string;

}

export const HeaderUi: React.FC<Props> = ({ className }) =>
{
    return (
    <header className={`${className} w-full py-4`}>
        <Navigation />
    </header>
    );
}