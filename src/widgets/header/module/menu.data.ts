import {IMenu} from "@/widgets/header";
import {APP_ROUTE, BOTTOM_ROUTE} from "@/lib/routes/app.route";
import {MIMenu} from "@/widgets/header/module/menu.interface";


export const MENU_DATA: IMenu[]  = [
    {
        label: 'Главная',
        href: APP_ROUTE.home(),
    },
    {
        label: 'Вопрос-Ответ',
        href: APP_ROUTE.faQ(),
    },
    {
        label: 'Сервис',
        href: APP_ROUTE.service(),
    },
    {
        label: 'Поддержка',
        href: APP_ROUTE.contact(),
    },

];

export const MINI_MENU_DATA: MIMenu[] = [
    {
        label: 'Коттеджы',
        href: BOTTOM_ROUTE.cottages(),
    },
    {
        label: 'Квартиры',
        href: BOTTOM_ROUTE.apartments(),
    },
    {
        label: 'Частные дома',
        href: BOTTOM_ROUTE.house(),
    },
    {
        label: 'Комнаты',
        href: BOTTOM_ROUTE.room(),
    },
    {
        label: 'Залы',
        href: BOTTOM_ROUTE.hall(),
    },
    {
        label: 'Хол',
        href: BOTTOM_ROUTE.hallone(),
    },
]
