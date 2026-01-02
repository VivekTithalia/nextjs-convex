import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return <div className="flex items-center justify-center min-h-screen">
        <div className="buttondiv absolute top-5 left-5">
            <Link href="/" className={buttonVariants({ variant: "outline" })}><ArrowLeft className="size-4" />back to home</Link>


        </div>
        <div className="child-div max-w-md mx-auto w-full">
            {children}

        </div>


    </div>
}