<script setup lang="ts">
import type { BlogPost } from "~/types/blog";
import { toBlogCard } from "~/utils/blog";

const props = defineProps<{
    posts: BlogPost[];
    hasPosts: boolean;
}>();

const cards = computed(() => props.posts.map(toBlogCard));
</script>

<template>
    <div
        v-if="cards.length"
        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
        <BlogCard v-for="card in cards" :key="card.to" :post="card" />
    </div>

    <div
        v-else-if="!hasPosts"
        role="status"
        class="py-20 text-center text-muted"
    >
        <p class="text-lg font-medium">No articles yet</p>

        <p class="mt-2 text-sm">Check back soon for new content.</p>
    </div>

    <div v-else role="status" class="py-20 text-center text-muted">
        <p class="text-lg font-medium">No articles found</p>

        <p class="mt-2 text-sm">Try a different search term.</p>
    </div>
</template>
