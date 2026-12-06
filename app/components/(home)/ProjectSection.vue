<script setup lang="ts">
import type { BlogPostProps } from "@nuxt/ui";
import { motion } from "motion-v";

const projects = ref<BlogPostProps[]>([
    {
        title: "Tria",
        description:
            "Tria generates your passwords on the fly from a single secret you keep in your head.",
        image: "https://socialify.git.ci/shahryar-pirooz/Tria/image?custom_language=Vue&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Shahryar-Pirooz/Tria",
    },
    {
        title: "RSS Reader",
        description:
            "A compact RSS/Atom reader built with Next.js, React, TypeScript, and Zustand.",
        image: "https://socialify.git.ci/Shahryar-Pirooz/rss-reader/image?custom_language=React&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Shahryar-Pirooz/rss-reader",
    },
    {
        title: "Socially",
        description:
            "Socially is a responsive social-media frontend built with React, TypeScript, and Vite",
        image: "https://socialify.git.ci/Five-o-One/Socially/image?custom_language=React&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Five-o-One/Socially",
    },
    {
        title: "Taskyrox",
        description:
            "A modern task management application built from scratch, without using any libraries or frameworks.",
        image: "https://socialify.git.ci/Five-o-One/Taskyrox/image?custom_language=TypeScript&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Five-o-One/Taskyrox",
    },
    {
        title: "Deck",
        description:
            "Deck is a terminal user interface (TUI) for managing a local Docker Engine from Linux and SSH terminals.",
        image: "https://socialify.git.ci/Shahryar-Pirooz/Deck/image?custom_language=Python&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Shahryar-Pirooz/Deck",
    },
    {
        title: "Django-RealTime-WhiteBoard",
        description:
            "A web application that enables users to collaborate on a virtual whiteboard in real-time",
        image: "https://socialify.git.ci/Cmatrix1/Django-RealTime-WhiteBoard/image?custom_language=JavaScript&font=Raleway&forks=1&issues=1&language=1&name=1&owner=1&pattern=Solid&pulls=1&stargazers=1&theme=Dark",
        to: "https://github.com/Cmatrix1/Django-RealTime-WhiteBoard",
    },
]);

const cardVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};
</script>

<template>
    <div class="flex items-end justify-between">
        <UPageHeader title="Selected Projects" :as="{ title: 'h2' }" />
        <UButton
            to="https://github.com/Shahryar-Pirooz?tab=repositories"
            variant="outline"
            color="neutral"
            trailing-icon="i-lucide-arrow-right"
        >
            All Projects
        </UButton>
    </div>

    <motion.section
        :variants="{ hidden: { opacity: 0 }, visible: { opacity: 1 } }"
        initial="hidden"
        while-in-view="visible"
        :viewport="{
            once: true,
            amount: 'some',
        }"
        :transition="{
            staggerChildren: 0.08,
        }"
        class="pt-6 pb-12 relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
        <div
            v-for="project in projects"
            :key="project.title"
            class="col-span-full sm:col-span-1"
        >
            <motion.div
                :variants="cardVariants"
                initial="hidden"
                while-in-view="visible"
                class="group rounded-xl p-6 bg-muted border border-border shadow-sm hover:shadow-md transition-shadow"
            >
                <ULink :to="project.to">
                    <NuxtImg
                        :src="project.image"
                        :alt="project.title"
                        width="400"
                        height="225"
                        fit="cover"
                        loading="lazy"
                        class="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <h3 class="text-lg font-bold text-highlighted mb-1">
                        {{ project.title }}
                    </h3>
                    <p class="text-muted text-sm mb-3">
                        {{ project.description }}
                    </p>
                </ULink>
            </motion.div>
        </div>
    </motion.section>
</template>
