<script setup lang="ts">
import type { BlogPostProps } from "@nuxt/ui";
import { motion } from "motion-v";

const { data: articles } = await useAsyncData("home-latest-articles", () =>
    queryCollection("blog").order("date", "DESC").limit(3).all(),
);

const posts = computed<BlogPostProps[]>(() =>
    (articles.value ?? []).map((article) => ({
        title: article.title,
        description: article.description,
        image: article.cover,
        date: article.date,
        to: article.path,
    })),
);

const gridVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};
</script>

<template>
    <section class="space-y-8">
        <!-- Header -->
        <div class="flex flex-wrap items-end justify-between gap-4">
            <div class="space-y-1">
                <h2 class="text-2xl font-bold tracking-tight text-highlighted">
                    Latest Articles
                </h2>
                <p class="text-muted text-sm">Recent articles and thoughts.</p>
            </div>

            <UButton
                to="/blog"
                variant="ghost"
                color="neutral"
                trailing-icon="i-lucide-arrow-right"
                class="group text-sm"
            >
                All Articles
            </UButton>
        </div>

        <!-- Grid -->
        <motion.div
            v-if="posts.length"
            :variants="gridVariants"
            initial="hidden"
            while-in-view="visible"
            :viewport="{ once: true, amount: 0.2 }"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
            <motion.article
                v-for="post in posts"
                :key="post.to"
                :variants="cardVariants"
                class="group relative flex flex-col rounded-2xl overflow-hidden bg-muted/50 border border-border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
            >
                <!-- Image -->
                <NuxtLink :to="post.to" class="relative block overflow-hidden">
                    <NuxtImg
                        v-if="post.image"
                        :src="post.image"
                        :alt="post.title"
                        width="600"
                        height="340"
                        fit="cover"
                        loading="lazy"
                        class="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                </NuxtLink>

                <!-- Content -->
                <div class="flex flex-col flex-1 gap-3 p-5">
                    <time
                        class="text-xs font-medium uppercase tracking-wide text-muted"
                    >
                        {{ post.date }}
                    </time>

                    <h3
                        class="text-base font-semibold leading-snug text-highlighted"
                    >
                        <NuxtLink
                            :to="post.to"
                            class="line-clamp-2 hover:text-primary transition-colors"
                        >
                            {{ post.title }}
                        </NuxtLink>
                    </h3>

                    <p class="text-sm text-muted line-clamp-2 flex-1">
                        {{ post.description }}
                    </p>

                    <NuxtLink
                        :to="post.to"
                        class="inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
                    >
                        Read more
                        <UIcon name="i-lucide-arrow-right" class="size-4" />
                    </NuxtLink>
                </div>
            </motion.article>
        </motion.div>

        <!-- Empty -->
        <div
            v-else
            class="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center"
        >
            <UIcon name="i-lucide-file-text" class="size-10 text-muted" />
            <p class="text-muted text-sm">No articles published yet.</p>
        </div>
    </section>
</template>
