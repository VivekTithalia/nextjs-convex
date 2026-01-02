import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { authComponent } from "./auth";

// Create a new task with the given text
export const createPost = mutation({
    args: {
        title: v.string(),
        body: v.string(),
        imageStorageId: v.optional(v.id("_storage")), // ✅ ADD
    },
    handler: async (ctx, args) => {
        const user = await authComponent.safeGetAuthUser(ctx);

        if (!user) {
            throw new ConvexError("Unauthorized");
        }

        const blogarticle = await ctx.db.insert("posts", {
            title: args.title,
            body: args.body,
            authorId: user._id,
            imageStorageId: args.imageStorageId, // ✅ ADD
        });

        return blogarticle;
    },
});

//get the post

export const getPost = query({
    args: {},
    handler: async (ctx) => {
        const posts = await ctx.db
            .query("posts")
            .order("desc")
            .collect();

        return Promise.all(
            posts.map(async (post) => {
                const imageUrl =
                    post.imageStorageId
                        ? await ctx.storage.getUrl(post.imageStorageId)
                        : null;

                return {
                    ...post,
                    imageUrl, // ✅ NEW FIELD
                };
            })
        );
    },
})

export const generateimageurl = mutation({
    args: {},
    handler: async (ctx) => {
        const user = await authComponent.safeGetAuthUser(ctx)
        //checking user authenticated or not
        if (!user) {
            throw new ConvexError("Unauthorized")
        }
        return await ctx.storage.generateUploadUrl()

    }
})
//get post by id

export const GetpostbyId = query({
    args: {
        //posts is a table name
        postId: v.id("posts")
    },
    handler: async (ctx, args) => {
        const post = await ctx.db.get("posts", args.postId)
        if (!post) {
            throw new ConvexError("Post not found")
        }
        const imageUrl = post.imageStorageId
            ? await ctx.storage.getUrl(post.imageStorageId)
            : null
        return {
            ...post,
            imageUrl,
        }
    }
})