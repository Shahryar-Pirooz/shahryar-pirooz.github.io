<script setup lang="ts">
const {
    query,
    currentPage,
    pageSize,
    totalItems,
    visible,
    hasPosts,
    pending,
} = useBlogListing();

useSeoMeta({
    title: "Blog",
    description: "Articles about web development and programming.",
});
</script>

<template>
    <UContainer class="py-12">
        <div class="mx-auto mb-10 max-w-3xl">
            <UPageHeader
                title="Blog"
                description="Thoughts, tutorials and articles about software development."
            />
        </div>

        <div class="mx-auto mb-10 max-w-xl">
            <BlogSearch v-model="query" />
        </div>

        <div
            v-if="pending"
            role="status"
            aria-live="polite"
            class="flex items-center justify-center gap-3 py-20 text-muted"
        >
            <UIcon
                name="i-iconoir-refresh"
                class="size-5 animate-spin"
                aria-hidden="true"
            />

            <span>Loading articles…</span>
        </div>

        <template v-else>
            <BlogList :posts="visible" :has-posts="hasPosts" />

            <div v-if="totalItems > 0" class="mt-12">
                <BlogPagination
                    v-model:page="currentPage"
                    :total="totalItems"
                    :items-per-page="pageSize"
                />
            </div>
        </template>
    </UContainer>
</template>
