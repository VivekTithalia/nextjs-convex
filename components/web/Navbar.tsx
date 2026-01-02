"use client"
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { useConvexAuth } from "convex/react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Menu } from "lucide-react";

export function Navbar() {
    const { isAuthenticated, isLoading } = useConvexAuth()
    const router = useRouter();
    return (
        <>
            <nav className=" p-3  flex items-center justify-between">
                {/* logo */}
                <div className="logo">
                    <Link href="/" className=" text-2xl font-bold">My <span className="text-blue-500">Blog</span></Link>

                </div>
                {/* links */}
                <div className="links md:flex hidden item-center gap-4">
                    <Link href="/" className={buttonVariants({ variant: "ghost" })}>Home</Link>
                    <Link href="/blog" className={buttonVariants({ variant: "ghost" })}>Blog</Link>
                    <Link href="/create" className={buttonVariants({ variant: "ghost" })}>Create</Link>
                </div>
                {/* buttons */}
                <div className="buttons flex item-center gap-4">
                    {isLoading ? <div className="w-[120px] md:block hidden h-9 rounded-md bg-muted animate-pulse" /> : isAuthenticated ? (<Button onClick={() => authClient.signOut({
                        fetchOptions: {
                            onSuccess: () => {
                                toast.success("Logged out successfully")
                                router.push("/")
                            },
                            onError: (error) => {
                                toast.error(error.error.message)
                            }
                        }
                    })} className="md:block hidden">Logout</Button>) : (
                        <>
                            <div className="btndiv gap-2 md:flex item-center hidden">
                                <Link href="/auth/login" className={buttonVariants({ variant: "outline" })}>Login</Link>
                                <Link href="/auth/sign-up" className={buttonVariants({ variant: "default" })}>Register</Link>

                            </div>


                        </>

                    )}

                    <ThemeToggle />
                    {/* sidebar */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button size="icon" variant="ghost" className="md:hidden">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>

                        <SheetContent side="right" className="w-72">
                            <SheetHeader>
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>

                            <div className="mt-6 flex flex-col gap-3">
                                <Link href="/" className={buttonVariants({ variant: "ghost" })}>
                                    Home
                                </Link>
                                <Link href="/blog" className={buttonVariants({ variant: "ghost" })}>
                                    Blog
                                </Link>
                                <Link
                                    href="/create"
                                    className={buttonVariants({ variant: "ghost" })}
                                >
                                    Create
                                </Link>

                                <div className="  p-2 mt-4">
                                    {isAuthenticated ? (
                                        <Button
                                            className="w-full"
                                            onClick={() =>
                                                authClient.signOut({
                                                    fetchOptions: {
                                                        onSuccess: () => {
                                                            toast.success("Logged out successfully");
                                                            router.push("/");
                                                        },
                                                    },
                                                })
                                            }
                                        >
                                            Logout
                                        </Button>
                                    ) : (
                                        <>
                                            <Link
                                                href="/auth/login"
                                                className={buttonVariants({
                                                    variant: "outline",
                                                    className: "w-full",
                                                })}
                                            >
                                                Login
                                            </Link>
                                            <Link
                                                href="/auth/sign-up"
                                                className={buttonVariants({
                                                    variant: "default",
                                                    className: "w-full mt-2",
                                                })}
                                            >
                                                Register
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </>


    )
}