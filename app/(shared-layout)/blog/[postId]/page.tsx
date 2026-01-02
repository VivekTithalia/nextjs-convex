import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Commentsection from "@/components/web/Commentsection";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { fetchAuthQuery } from "@/lib/auth-server";
import { preloadQuery } from "convex/nextjs";
import { ArrowLeftIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

interface postidroute {
    params: Promise<{ postId: Id<"posts"> }>
}

export async function generateMetadata({ params }: postidroute) {
    const { postId } = await params
    const post = await fetchAuthQuery(api.posts.GetpostbyId, { postId })
    if (!post) {
        return {
            title: "Post not found",
            description: "Post not found"
        }
    }
    return {
        title: post.title,
        description: post.body
    }

}
export default async function PostIdRoute({ params }: postidroute) {
    const { postId } = await params
    if (!postId) {
        return redirect("/auth/login")
    }
    const post = await fetchAuthQuery(api.posts.GetpostbyId, { postId })
    if (!post) {
        return <div className="text-center text-2xl font-semibold">Post not found</div>
    }
    const preloadedTasks = await preloadQuery(api.comments.getcommentsbyPostbyId, {

        postId: postId
    })
    return (

        <>
            <div className="main-div min-h-screen w-full flex justify-center items-center p-4">
                <div className="max-w-3xl mx-auto w-full">
                    <Link href="/blog" className="">
                        <Button className={buttonVariants()}>
                            <ArrowLeftIcon className=" h-4 w-4" />
                            Back to blog
                        </Button>
                    </Link>
                    <div className="w-full mt-5 rounded-xl overflow-hidden shadow-sm aspect-[16/9] relative">
                        <Image
                            src={post.imageUrl ?? "/placeholder.jpg"}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="title-div mt-5">
                        <h1 className="text-3xl font-semibold">{post.title}</h1>
                    </div>
                    <div className="date-div">
                        <p className="text-muted-foreground">{new Date(post._creationTime).toDateString()}</p>
                    </div>
                    <div className="body-div mt-5">
                        <p className="text-muted-foreground line-clamp-3">{post.body}</p>
                    </div>
                    <Separator className=" mt-5" />
                    <Commentsection preloadedTasks={preloadedTasks} />
                </div>
            </div>
        </>
    )


}