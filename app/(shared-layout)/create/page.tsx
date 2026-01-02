"use client"
import { CreateBlogactions } from "@/app/actions";
import { blogSchema } from "@/app/schemas/blog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { Loader2 } from "lucide-react";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";


export default function CreateRoute() {

    const [loading, setLoading] = useState(false);
    const mutation = useMutation(api.posts.createPost)
    //creating endpoints
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(blogSchema),
        defaultValues: {

            title: "",
            content: "",
            image: undefined
        }
    })
    async function onSubmit(data: z.infer<typeof blogSchema>) {
        try {
            setLoading(true)
            // await mutation({
            //     title: data.title,
            //     body: data.content,
            // });
            await CreateBlogactions(data)

            // toast.success("Post created successfully");

            // router.push("/");
        } catch (error: any) {
            toast.error(error?.message ?? "You must be logged in");
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className=" min-h-screen w-full flex justify-center items-center">
            <div className="child-div max-w-xl w-full mx-auto" >

                <Card>



                    <CardHeader>
                        <CardTitle>Create Post</CardTitle>
                        <CardDescription>
                            share your posts with the world
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <FieldGroup>
                                <Controller name="title" control={form.control} render={({ field, fieldState }) => (
                                    <Field>
                                        <FieldLabel>Title</FieldLabel>
                                        <Input aria-invalid={!!fieldState.error} autoComplete="off" placeholder="Title" {...field} type="text" />
                                        {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                    </Field>
                                )} />
                                <Controller name="content" control={form.control} render={({ field, fieldState }) => (
                                    <Field>
                                        <FieldLabel>Content</FieldLabel>
                                        <Textarea aria-invalid={!!fieldState.error} autoComplete="off" placeholder="Content" {...field} />
                                        {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                    </Field>
                                )} />
                                <Controller name="image" control={form.control} render={({ field, fieldState }) => (
                                    <Field>
                                        <FieldLabel>Image</FieldLabel>
                                        <Input aria-invalid={!!fieldState.error} placeholder="Image" accept="image/*" type="file" onChange={(e) => { const file = e.target.files?.[0]; field.onChange(file) }} />
                                        {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                    </Field>
                                )} />
                                <Button disabled={loading}>
                                    {loading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        "Create Post"
                                    )}
                                </Button>

                            </FieldGroup>



                        </form>
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}