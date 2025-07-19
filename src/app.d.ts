/// <reference types="svelte-clerk/env" />

declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    interface PageData {
      token: string | null;
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export {};
