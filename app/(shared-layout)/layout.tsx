import { Navbar } from "@/components/web/Navbar";
import { ReactNode } from "react";

export default function Sharedlayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Navbar />
            {children}
        </>
    )
}