import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

//schema.ts this file is used to create tables in convex we have currently two table posts and now comments

export default defineSchema({
    //convex well automatic create id
    //posts its a table name
    posts: defineTable({
        title: v.string(),
        body: v.string(),
        authorId: v.string(),
        imageStorageId: v.optional(v.id("_storage"))
    }),
    comments: defineTable({
        postId: v.id("posts"),
        body: v.string(),
        authorId: v.string(),
        authorName: v.string()

    })
})
