"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { signInSchema, signUpSchema } from "@/app/schemas/auth"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller } from "react-hook-form";
import { authClient } from "@/lib/auth-client";
import z from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { Loader2 } from "lucide-react";

export default function Loginpage() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(signInSchema),
        defaultValues: {

            email: "",
            password: "",
        }
    })
    useEffect(() => {
        form.reset({
            email: "",
            password: "",
        });

    }, [])
    async function onSubmit(data: z.infer<typeof signInSchema>) {
        startTransition(async () => {
            await authClient.signIn.email({
                email: data.email,
                password: data.password,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Logged in successfully")
                        router.push("/")
                    },
                    onError: (error) => {
                        toast.error(error.error.message)
                    }
                }

            })

        })

        console.log("data", data)

    }
    return (
        <>
            <Card>
                {/* cartheader */}
                <CardHeader>
                    <CardTitle>Login</CardTitle>
                    <CardDescription>Login to see  blog posts</CardDescription>
                </CardHeader>
                {/* cartcontent */}
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} autoComplete="off">
                        <FieldGroup className=" gap-y-4">

                            <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input aria-invalid={!!fieldState.error} autoComplete="off" placeholder="john doe@example.com" {...field} type="email" />
                                    {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                </Field>
                            )} />
                            <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input aria-invalid={!!fieldState.error} autoComplete="off" placeholder="password" {...field} type="password" />
                                    {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                </Field>
                            )} />
                            <Button disabled={isPending}>{isPending ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : "Sign In"}</Button>
                        </FieldGroup>


                    </form>
                </CardContent>


            </Card>
        </>
    )
}