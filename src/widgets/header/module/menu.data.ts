import {IMenu} from "@/widgets/header";
import {APP_ROUTE} from "@/lib/routes/app.route";


export const MENU_DATA: IMenu[]  = [
    {
        label: 'About',
        href: APP_ROUTE.home(),
    },
    {
        label: 'Check Up',
        href: APP_ROUTE.home(),
    },
    {
        label: 'Membership',
        href: APP_ROUTE.home(),
    },
    {
        label: 'FAQs',
        href: APP_ROUTE.home(),
    },

];
