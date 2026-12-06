<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

// const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
    {
        label: "Home",
        to: "/",
    },
    {
        label: "Blog",
        to: "/blog",
    },
    // {
    //     label: "About",
    //     to: "/about",
    // },
]);
</script>

<template>
    <UHeader>
        <template #title>
            <span
                >Shahryar
                <div
                    class="size-1 bg-primary-400 animate-ping inline-flex"
                ></div
            ></span>
        </template>

        <UNavigationMenu :items="items" />

        <template #body>
            <UNavigationMenu
                :items="items"
                orientation="vertical"
                class="text-red-400"
            />
        </template>
        <template #right>
            <UColorModeButton />

            <UTooltip text="Open on GitHub" :kbds="['meta', 'G']">
                <UButton
                    color="neutral"
                    variant="ghost"
                    to="https://github.com/nuxt/ui"
                    target="_blank"
                    icon="i-iconoir-github"
                    aria-label="GitHub"
                />
            </UTooltip>
        </template>
    </UHeader>
</template>
