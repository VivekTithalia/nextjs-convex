"use server";

import z from "zod";
import { blogSchema } from "./schemas/blog";
import { api } from "@/convex/_generated/api";
import { redirect } from "next/navigation";
import type { Id } from "@/convex/_generated/dataModel";
import { revalidatePath } from "next/cache";

import { fetchAuthMutation } from "@/lib/auth-server";

export async function CreateBlogactions(
    data: z.infer<typeof blogSchema>
) {
    const parsed = blogSchema.safeParse(data);

    if (!parsed.success) {
        throw new Error("Invalid form data");
    }

    let imageStorageId: Id<"_storage"> | undefined = undefined;

    if (parsed.data.image) {
        const uploadUrl = await fetchAuthMutation(
            api.posts.generateimageurl,
            {}
        );

        const uploadRes = await fetch(uploadUrl, {
            method: "POST",
            headers: {
                "Content-Type": parsed.data.image.type,
            },
            body: parsed.data.image,
        });

        if (!uploadRes.ok) {
            throw new Error("Image upload failed");
        }

        const json = await uploadRes.json();

        imageStorageId = json.storageId as Id<"_storage">;
    }

    await fetchAuthMutation(api.posts.createPost, {
        title: parsed.data.title,
        body: parsed.data.content,
        imageStorageId,
    });
    revalidatePath("/blog");

    redirect("/blog");
}
