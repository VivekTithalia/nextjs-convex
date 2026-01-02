import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { authComponent } from "./auth";

export const getcommentsbyPostbyId = query({
    args: {
        postId: v.id("posts")
    },
    handler: async (ctx, args) => {
        const comments = await ctx.db.query("comments").filter((q) => q.eq(q.field("postId"), args.postId)).order("desc").collect()
        return comments
    }
})

export const createPost = mutation({
    args: {
        postId: v.id("posts"),
        body: v.string()
    },
    handler: async (ctx, args) => {
        const user = await authComponent.safeGetAuthUser(ctx)
        if (!user) {
            throw new ConvexError("Unauthorized")
        }
        const comment = await ctx.db.insert("comments", {
            postId: args.postId,
            body: args.body,
            authorId: user._id,
            authorName: user.name
        })
        return comment
    }
})