<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

// const items: NavigationMenuItem[] = [
//     {
//         label: "Home",
//         to: "/",
//     },
//     {
//         label: "Projects",
//         to: "#projects",
//     },
//     {
//         label: "Blog",
//         to: "#blog",
//     },
//     {
//         label: "About",
//         to: "#about",
//     },
// ];
</script>

<template>
    <UFooter>
        <template #left>
            <p class="text-muted text-sm">
                Copyright © {{ new Date().getFullYear() }}
            </p>
        </template>

        <!-- <UNavigationMenu :items="items" variant="link" /> -->

        <template #right>
            <UButton
                icon="i-iconoir-telegram-circle"
                color="neutral"
                variant="ghost"
                to="https://t.me/DevShahryar"
                target="_blank"
                aria-label="Telegram"
            />
            <UButton
                icon="i-iconoir-github-circle"
                color="neutral"
                variant="ghost"
                to="https://github.com/shahryar-pirooz"
                target="_blank"
                aria-label="GitHub"
            />
            <UButton
                icon="i-iconoir-linkedin"
                color="neutral"
                variant="ghost"
                to="https://linkedin.com/in/shahryar-pirooz/"
                target="_blank"
                aria-label="LinkedIn"
            />
        </template>
    </UFooter>
</template>
