<script setup lang="ts">
import type { ButtonProps } from "@nuxt/ui";
import { motion } from "motion-v";

const links = ref<ButtonProps[]>([
    {
        label: "Let's work together",
        to: "mailto:YOUR_EMAIL",
        icon: "i-iconoir-mail",
        color: "primary",
    },
    {
        label: "Explore my GitHub",
        to: "https://github.com/Shahryar-Pirooz",
        target: "_blank",
        color: "neutral",
        icon: "i-iconoir-github",
        variant: "outline",
        trailingIcon: "",
    },
]);

const ctaVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};
</script>

<template>
    <section
        id="contact"
        class="relative isolate overflow-hidden py-20 sm:py-28 rounded-2xl"
    >
        <!-- Background -->
        <div
            class="absolute inset-0 -z-10 bg-linear-to-br from-primary-900/20 via-default to-primary-900/10"
        />

        <div
            class="absolute -bottom-40 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
        />

        <motion.div
            :variants="ctaVariants"
            initial="hidden"
            while-in-view="visible"
            :viewport="{
                once: true,
                amount: 'some',
            }"
            :transition="{
                duration: 0.6,
                ease: 'easeOut',
            }"
            class="mx-auto max-w-4xl px-6"
        >
            <UPageCTA
                variant="naked"
                :links="links"
                :ui="{
                    root: 'mx-auto max-w-4xl px-6',
                    container: 'gap-6',
                    title: 'text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight',
                    description:
                        'max-w-2xl mx-auto text-base sm:text-lg text-muted leading-relaxed',
                    links: 'gap-3 mt-2',
                }"
            >
                <template #title>
                    Have an interesting project<br class="hidden sm:block" />
                    <span class="text-primary">in mind?</span>
                </template>

                <template #description>
                    I'm always open to meaningful collaborations, challenging
                    projects, and conversations about web development and
                    technology. Let's build something useful.
                </template>
            </UPageCTA>
        </motion.div>
    </section>
</template>
