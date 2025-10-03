export const APP_ROUTE = {
    root: (path: string | "")=> path,

    home: () => APP_ROUTE.root('#Hero'),
};