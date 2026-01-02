"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Controller, useForm } from "react-hook-form";

import { signUpSchema } from "@/app/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader2 } from "lucide-react";


export default function SignUp() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const form = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        }
    })
    async function onSubmit(data: z.infer<typeof signUpSchema>) {
        startTransition(async () => {
            await authClient.signUp.email({
                email: data.email,
                password: data.password,
                name: data.name,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Account created successfully")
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
                    <CardTitle>Sign Up</CardTitle>
                    <CardDescription>Create an account to start blogging</CardDescription>
                </CardHeader>
                {/* cartcontent */}
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup className=" gap-y-4">
                            <Controller name="name" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Full Name</FieldLabel>
                                    <Input aria-invalid={!!fieldState.error} placeholder="john doe" {...field} />
                                    {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                </Field>
                            )} />
                            <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input aria-invalid={!!fieldState.error} placeholder="john doe@example.com" {...field} type="email" />
                                    {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                </Field>
                            )} />
                            <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input aria-invalid={!!fieldState.error} placeholder="password" {...field} type="password" />
                                    {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
                                </Field>
                            )} />
                            <Button disabled={isPending}> {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign Up"} </Button>
                        </FieldGroup>


                    </form>
                </CardContent>


            </Card>

        </>
    )
}