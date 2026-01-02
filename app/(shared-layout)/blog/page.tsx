
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { fetchAuthQuery } from "@/lib/auth-server";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

// export const dynamic = "force-static";
// export const revalidate = 30;
export const metadata: Metadata = {
    title: "Blogs",
    description: "Read our latest blogs"
};
export default function BlogPage() {

    return (
        <>
            <div className="main-div p-2">
                <div className="headings text-center  mt-10">
                    <h1 className="text-3xl font-bold mb-2">Our Blogs</h1>
                    <p className="text-gray-500">Read our latest blogs</p>
                </div>
                <Suspense fallback={<SkeletonLoadingUI />}>

                    <Loadingblog />
                </Suspense>



            </div>

        </>


    )
}

async function Loadingblog() {
    const data = await fetchAuthQuery(api.posts.getPost)
    return (
        <div className="posts-div grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">
            {data?.map((post) => (
                <Card className="overflow-hidden" key={post._id}>
                    <div className="relative h-48 w-full">
                        {post.imageUrl && (
                            <Image
                                src={post.imageUrl}
                                alt={post.title}
                                fill
                                className="object-cover"
                            />
                        )}
                    </div>

                    <CardContent className="pt-4">
                        <Link href={`/blog/${post._id}`}>
                            <h1 className="text-xl font-semibold">{post.title}</h1>
                        </Link>
                        <p className="text-muted-foreground line-clamp-3">{post.body}</p>
                    </CardContent>

                    <CardFooter>
                        <Link href={`/blog/${post._id}`} className="w-full">
                            <Button className="w-full">Read More</Button>
                        </Link>
                    </CardFooter>
                </Card>


            ))}

        </div>

    )

}

function SkeletonLoadingUI() {
    return (
        <div className="posts-div grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">
            {Array.from({ length: 6 }).map((_, index) => (
                <Card key={index}>
                    <div className="image-div">
                        <Skeleton className="w-full h-48" />
                    </div>
                    <CardContent>
                        <Skeleton className="h-4 mb-2" />
                        <Skeleton className="h-4 mb-2" />
                        <Skeleton className="h-4 mb-2" />
                    </CardContent>
                    <CardFooter>
                        <Skeleton className="h-7 w-full" />
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}