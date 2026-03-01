import type { ReactNode } from "react";
import { InvertoryPage, MembersPage } from "../features";
import ProfilSide from "../features/profil";

interface Iroutes {
    id: number;
    path: string;
    elements: ReactNode;
}
export const routes: Iroutes[] = [
    {
        id: 1,

        path: "/",

        elements: <MembersPage />,
    },
    {
        id: 2,

        path: "/members",
        elements: <MembersPage />,
    },
    {
        id: 3,

        path: "/pos",
        elements: "POS",
    },
    {
        id: 4,

        path: "/inventory",
        elements: <InvertoryPage />,
    },
    {
        id: 5,

        path: "/products",
        elements: "Products",
    },
    {
        id: 6,

        path: "/visit",
        elements: "Visit",
    },
    {
        id: 7,

        path: "/payment",
        elements: "Payment",
    },
    {
        id: 8,

        path: "/profil",
        elements: <ProfilSide/>,
    },
];
