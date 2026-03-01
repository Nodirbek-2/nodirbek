import { lazy } from "react";

const MembersPage = lazy(() => import("./members"));
const InvertoryPage = lazy(() => import("./invertory"));

export { MembersPage, InvertoryPage};
