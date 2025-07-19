import { v } from "convex/values";
import { mutation, query } from "$convex/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    // Get tasks and user email
    const user = await ctx.auth.getUserIdentity();
    const tasks = await ctx.db.query("tasks").collect();
    return tasks.map((task) => ({ ...task, assigner: user?.email || "not@logged.in" }));
  },
});

export const create = mutation({
  args: {
    text: v.string(),
  },
  handler: async (ctx, { text }) => {
    // Create task
    await ctx.db.insert("tasks", { text, completed: false });
  },
});

export const remove = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, { id }) => {
    // Delete task
    await ctx.db.delete(id);
  },
});

export const toggle = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, { id }) => {
    // Toggle task completed
    const task = await ctx.db.get(id);
    if (task) {
      await ctx.db.patch(id, { completed: !task.completed });
    }
  },
});
