<script lang="ts">
  import { api } from "$convex/api";
  import type { Id } from "$convex/dataModel";
  import { useConvexClient, useQuery } from "convex-svelte";
  import { useClerkContext } from "svelte-clerk";

  // State
  let text = $state("");
  const client = useConvexClient();
  const context = useClerkContext();
  const query = useQuery(api.tasks.get, {});
  const email = $derived(context.user?.primaryEmailAddress);

  // Helpers
  async function createTask(event: Event) {
    event.preventDefault();
    if (text.length > 0) {
      await client.mutation(api.tasks.create, { text });
      text = "";
    }
  }

  async function removeTask(id: Id<"tasks">) {
    await client.mutation(api.tasks.remove, { id });
  }

  async function toggleTask(id: Id<"tasks">) {
    await client.mutation(api.tasks.toggle, { id });
  }
</script>

<svelte:head>
  <title>Tasks</title>
</svelte:head>

<form class="mb-4 flex gap-4" onsubmit={createTask}>
  <input class="input" type="text" bind:value={text} placeholder="Task..." />
  <button class="btn btn-primary">Create task</button>
</form>

{#if email}
  <p class="mb-4">You are logged in as <u>{email}</u>.</p>
{/if}

{#if query.isLoading}
  Loading...
{:else if query.error}
  Failed to load: {query.error.toString()}
{:else if query.data.length === 0}
  No tasks found.
{:else}
  <ul class="list-inside list-disc space-y-4">
    {#each query.data as task}
      <li class="space-x-1">
        <button onclick={() => toggleTask(task._id)} class="cursor-pointer">{task.completed ? "✅" : "⬜"}</button>
        <b>{task.text}</b>
        <span>assigned by {task.assigner}</span>
        <button onclick={() => removeTask(task._id)} class="cursor-pointer text-red-500 hover:text-red-700">Remove</button>
      </li>
    {/each}
  </ul>
{/if}
