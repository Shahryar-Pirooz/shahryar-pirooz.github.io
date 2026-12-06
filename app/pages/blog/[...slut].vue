<script setup lang="ts">
const route = useRoute();

const { data: article } = await useAsyncData(`article-${route.path}`, () =>
    queryCollection("blog").path(route.path).first(),
);

if (!article.value) {
    throw createError({
        statusCode: 404,
        statusMessage: "Article Not Found",
    });
}

useSeoMeta({
    title: article.value.title,
    description: article.value.description,
    ogTitle: article.value.title,
    ogDescription: article.value.description,
    ogImage: article.value.cover,
});
</script>

<template>
    <ContentDoc />
    <UContainer>
        <main class="article-page">
            <!-- Article Header -->
            <header class="article-header">
                <div class="flex flex-wrap gap-2 mb-4">
                    <UBadge
                        v-for="tag in article?.tags"
                        :key="tag"
                        color="primary"
                        variant="subtle"
                    >
                        {{ tag }}
                    </UBadge>
                </div>

                <h1 class="text-4xl font-bold tracking-tight">
                    {{ article?.title }}
                </h1>

                <p class="text-muted text-lg mt-4">
                    {{ article?.description }}
                </p>

                <div class="flex items-center gap-3 mt-6 text-sm text-muted">
                    <span>{{ article?.author }}</span>

                    <span>·</span>

                    <time :datetime="String(article?.date)">
                        {{
                            new Date(
                                article?.date ? article?.date : "0",
                            ).toLocaleDateString()
                        }}
                    </time>
                </div>

                <NuxtImg
                    v-if="article && article.cover"
                    :src="article?.cover"
                    :alt="article?.title"
                    class="w-full aspect-video object-cover rounded-2xl mt-8"
                />
            </header>

            <!-- Article Content -->
            <ContentRenderer
                v-if="article"
                :value="article"
                class="article-content"
            />

            <!-- Back to Blog -->
            <div class="mt-16 pt-8 border-t border-default">
                <UButton
                    to="/blog"
                    variant="outline"
                    color="neutral"
                    icon="i-lucide-arrow-left"
                >
                    Back to Blog
                </UButton>
            </div>
        </main>
    </UContainer>
</template>

<style scoped>
.article-page {
    max-width: 800px;
    margin-inline: auto;
    padding-block: 3rem 6rem;
}

.article-header {
    margin-bottom: 3rem;
}

.article-content {
    font-size: 1.05rem;
    line-height: 1.9;
}

.article-content :deep(h1),
.article-content :deep(h2),
.article-content :deep(h3) {
    font-weight: 700;
    line-height: 1.4;
    scroll-margin-top: 6rem;
}

.article-content :deep(h2) {
    font-size: 1.75rem;
    margin-block: 3rem 1rem;
}

.article-content :deep(h3) {
    font-size: 1.35rem;
    margin-block: 2rem 1rem;
}

.article-content :deep(p) {
    margin-block: 1.25rem;
}

.article-content :deep(a) {
    color: var(--ui-primary);
    text-decoration: underline;
    text-underline-offset: 4px;
}

.article-content :deep(ul),
.article-content :deep(ol) {
    padding-inline-start: 1.75rem;
    margin-block: 1.5rem;
}

.article-content :deep(li) {
    margin-block: 0.5rem;
}

.article-content :deep(blockquote) {
    border-inline-start: 3px solid var(--ui-primary);
    padding: 1rem 1.5rem;
    margin-block: 2rem;
    background: var(--ui-bg-elevated);
    border-radius: 0 0.75rem 0.75rem 0;
}

.article-content :deep(pre) {
    padding: 1.25rem;
    overflow-x: auto;
    border-radius: 0.75rem;
    margin-block: 2rem;
}

.article-content :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: 1rem;
    margin-block: 2rem;
}
</style>
