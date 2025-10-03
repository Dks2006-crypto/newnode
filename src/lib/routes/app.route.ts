export const APP_ROUTE = {
    root: (path: string | "")=> path,

    home: () => APP_ROUTE.root('/'),
    service: () => APP_ROUTE.root('/service'),
    faQ: () => APP_ROUTE.root('/FAQ'),
    contact: () => APP_ROUTE.root('/contact'),

    articles: {
        index: () => APP_ROUTE.root('/articles'),
        show: (slug: string) => APP_ROUTE.root('/articles/' + slug),
    },

};
export const BOTTOM_ROUTE = {
    root: (path: string | "")=> path,
    cottages: () => BOTTOM_ROUTE.root('/cottages'),
    apartments: () => BOTTOM_ROUTE.root('/apartments'),
    house: () => BOTTOM_ROUTE.root('/house'),
    room: () => BOTTOM_ROUTE.root('/room'),
    hall: () => BOTTOM_ROUTE.root('/hall'),
    hallone: () => BOTTOM_ROUTE.root('/hallone'),


}