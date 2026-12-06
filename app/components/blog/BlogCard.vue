<script setup lang="ts">
import type { BlogPostCard } from "~/types/blog";

defineProps<{
    post: BlogPostCard;
}>();

const dateFormatter = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
});

function formatDate(date: Date): string {
    return dateFormatter.format(date);
}
</script>

<template>
    <article
        class="group flex h-full flex-col overflow-hidden rounded-xl border border-default bg-elevated transition-shadow hover:shadow-md"
    >
        <NuxtLink
            :to="post.to"
            class="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            <div v-if="post.cover" class="aspect-video overflow-hidden">
                <NuxtImg
                    :src="post.cover"
                    :alt="post.title"
                    width="640"
                    height="360"
                    fit="cover"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <div class="flex flex-1 flex-col gap-3 p-6">
                <div v-if="post.tags.length" class="flex flex-wrap gap-2">
                    <UBadge
                        v-for="tag in post.tags"
                        :key="tag"
                        color="primary"
                        variant="subtle"
                    >
                        {{ tag }}
                    </UBadge>
                </div>

                <h2
                    class="text-xl font-semibold tracking-tight transition-colors group-hover:text-primary"
                >
                    {{ post.title }}
                </h2>

                <p class="line-clamp-2 text-muted">
                    {{ post.description }}
                </p>

                <div
                    class="mt-auto flex items-center gap-2 pt-2 text-sm text-muted"
                >
                    <span>{{ post.author }}</span>

                    <span aria-hidden="true">·</span>

                    <time :datetime="post.date.toISOString()">
                        {{ formatDate(post.date) }}
                    </time>
                </div>
            </div>
        </NuxtLink>
    </article>
</template>
