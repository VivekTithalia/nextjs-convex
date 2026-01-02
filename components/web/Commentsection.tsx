"use client"
import { Loader2, MessagesSquare } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import commentSchema from "@/app/schemas/comment";
import { Field } from "../ui/field";
import { Textarea } from "../ui/textarea";
import { Button, buttonVariants } from "../ui/button";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { Preloaded, useMutation, usePreloadedQuery, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import z from "zod";
import { toast } from "sonner";
import { useTransition } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function commentsection(props: {
    preloadedTasks: Preloaded<typeof api.comments.getcommentsbyPostbyId>;
}) {
    const [isPending, startTransition] = useTransition();
    const params = useParams<{ postId: Id<"posts"> }>()
    const data = usePreloadedQuery(props.preloadedTasks)
    const Createcomment = useMutation(api.comments.createPost)
    const form = useForm({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId: params.postId
        }
    })
    async function onSubmit(data: z.infer<typeof commentSchema>) {
        startTransition(async () => {
            try {
                await Createcomment(data)
                toast.success("comment created")
                form.reset()

            } catch (error) {
                toast.error("comment not created")
            }
        })
    }
    return (
        <Card className=" mt-5">
            <CardHeader className=" flex flex-row gap-4 items-center border-b ">
                <MessagesSquare className=" h-5 w-5" />
                <h1>{data?.length} comments</h1>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <Controller name="body" control={form.control} render={({ field, fieldState }) => (
                        <Field>

                            <Textarea {...field} placeholder="write comment" />
                            {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                        </Field>
                    )} />
                    <div className="btn mt-5">

                        <Button disabled={isPending}> {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Comment"} </Button>
                    </div>

                </form>
                <section className=" mt-5">
                    {data?.map((comment) => (
                        <div key={comment._id} className=" flex items-center gap-2 mb-5">
                            <Avatar>
                                <AvatarImage src={`https://avatar.vercel.sh/${comment.authorName}`} alt={comment.authorName} />
                                <AvatarFallback> {comment.authorName.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="name">{comment.authorName}</div>
                                <p className=" text-xs text-foreground/70">{comment.body}</p>
                            </div>
                        </div>
                    ))}

                </section>
            </CardContent>
        </Card>
    )
}