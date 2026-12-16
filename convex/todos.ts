import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import { internalMutation, mutation, query } from "./_generated/server";

export const getTodos = query({
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").order("desc").collect();
    return todos;
  },
});

export const addTodo = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    const todoId = await ctx.db.insert("todos", {
      text: args.text,
      isCompleted: false,
    });

    return todoId;
  },
});

export const toggleTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    const todo = await ctx.db.get(args.id);

    if (!todo) {
      throw new ConvexError(`Todo with id ${args.id} not found`);
    }

    await ctx.db.patch(args.id, { isCompleted: !todo.isCompleted });
  },
});

export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const updateTodo = mutation({
  args: { id: v.id("todos"), text: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      text: args.text,
    });
  },
});

export const deleteAllTodos = mutation({
  handler: async (ctx) => {
    const todos = await ctx.db.query("todos").collect();
    for (const todo of todos) {
      await ctx.db.delete(todo._id);
    }

    return { deletedCount: todos.length };
  },
});

/**
 * No Convex, não existe um deleteAll() direto na API padrão — você consulta os documentos da tabela
 * com .collect() e deleta cada _id dentro de uma mutation.
 * Como cada mutation roda em uma única transação atômica, isso funciona bem para volumes
 * pequenos ou médios. Se a tabela tiver muitos registros, prefira deletar em lotes (paginação ou scheduler)
 * para evitar estourar limites de leitura/escrita da transação.
 */
export const deleteAllTodosBatch = internalMutation({
  args: { batchSize: v.optional(v.number()) },
  handler: async (ctx, { batchSize = 100 }) => {
    const todos = await ctx.db.query("todos").take(batchSize);

    for (const todo of todos) {
      await ctx.db.delete(todo._id);
    }

    if (todos.length === batchSize) {
      await ctx.scheduler.runAfter(0, internal.todos.deleteAllTodosBatch, {
        batchSize,
      });
    }

    return { deletedCount: todos.length };
  },
});
