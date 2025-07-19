<script lang="ts">
  import "../app.css";
  import "@fontsource/geist";
  import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton } from "svelte-clerk";
  import { setupConvex, useConvexClient } from "convex-svelte";
  import { PUBLIC_CONVEX_URL } from "$env/static/public";

  // Props
  const { data, children } = $props();

  // Convex
  setupConvex(PUBLIC_CONVEX_URL);
  const convexClient = useConvexClient();
  convexClient.setAuth(async () => data.token);
</script>

<ClerkProvider>
  <div class="mx-auto mt-2 max-w-screen-lg p-4">
    <div class="flex items-center justify-between">
      <h1 class="mb-4 text-3xl font-bold">Tasks</h1>

      <div class="min-w-8">
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </div>

    {@render children()}
  </div>
</ClerkProvider>
