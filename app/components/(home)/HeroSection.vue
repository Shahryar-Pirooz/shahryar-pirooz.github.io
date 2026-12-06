<script setup lang="ts">
import type { ButtonProps } from "@nuxt/ui";
import { motion } from "motion-v";

const links = ref<ButtonProps[]>([
    {
        label: "View Projects",
        to: "https://github.com/Shahryar-Pirooz?tab=repositories",
        icon: "i-iconoir-github",
        target: "_blank",
    },
    {
        label: "Contact me",
        to: "#contact",
        color: "neutral",
        variant: "subtle",
        icon: "i-iconoir-mail",
    },
]);

const viewportOptions = { once: true, amount: 0.2 };

const fadeUp = (y = 16, duration = 0.6) => ({
    hidden: { opacity: 0, y },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration, ease: "easeOut" },
    },
});

const heroTitleVariants = fadeUp(24, 1.1);
const heroDescriptionVariants = fadeUp(12, 0.6);
const heroLinkVariants = fadeUp(12, 0.6);

const stars = Array.from({ length: 80 }, (_, i) => {
    const seed = (n: number) => {
        const x = Math.sin(n * 9301 + 49297) * 233280;
        return x - Math.floor(x);
    };
    return {
        id: i,
        top: `${seed(i + 1) * 100}%`,
        left: `${seed(i + 101) * 100}%`,
        size: `${seed(i + 201) * 2 + 1}px`,
        delay: `${seed(i + 301) * 6}s`,
        duration: `${seed(i + 401) * 3 + 3}s`,
    };
});
</script>

<template>
    <section
        class="relative isolate flex min-h-screen items-center justify-center overflow-hidden"
    >
        <div class="hero-background" aria-hidden="true">
            <div class="nebula nebula-one" />
            <div class="nebula nebula-two" />

            <div class="starfield">
                <span
                    v-for="star in stars"
                    :key="star.id"
                    class="star"
                    :style="{
                        top: star.top,
                        left: star.left,
                        width: star.size,
                        height: star.size,
                        animationDelay: star.delay,
                        animationDuration: star.duration,
                    }"
                />
            </div>

            <span class="shooting-star shooting-star-one" />
            <span class="shooting-star shooting-star-two" />

            <div class="horizon" />
        </div>

        <UPageHero
            orientation="vertical"
            :links="links"
            :ui="{ root: 'relative z-10 py-0' }"
        >
            <template #title>
                <motion.div
                    :variants="heroTitleVariants"
                    initial="hidden"
                    animate="visible"
                >
                    <span>
                        I build fast, accessible <br />
                        interfaces for the web.
                    </span>
                </motion.div>
            </template>

            <template #description>
                <motion.div
                    :variants="heroDescriptionVariants"
                    initial="hidden"
                    animate="visible"
                >
                    <span>
                        Frontend-focused Software Engineer with solid backend
                        knowledge, building full-stack projects, developer
                        tools, and open-source software. Passionate about Linux,
                        self-hosting, and system architecture.
                    </span>
                </motion.div>
            </template>

            <template #links>
                <motion.div
                    class="flex flex-row flex-wrap justify-center gap-5"
                    :variants="heroLinkVariants"
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div
                        v-for="btn in links"
                        :key="btn.label"
                        :variants="heroLinkVariants"
                    >
                        <UButton
                            class="p-4"
                            :label="btn.label"
                            :color="btn.color"
                            :variant="btn.variant"
                            :icon="btn.icon"
                            :to="btn.to"
                            :target="btn.target"
                        />
                    </motion.div>
                </motion.div>
            </template>
        </UPageHero>
    </section>
</template>

<style scoped>
.hero-background {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    pointer-events: none;
}
.nebula {
    position: absolute;
    width: 55rem;
    aspect-ratio: 1;
    border-radius: 50%;
    filter: blur(120px);
    will-change: transform;
    background: var(--ui-color-primary-300);
    opacity: 0.25;
}

.nebula-one {
    top: -25rem;
    right: -15rem;
    animation: drift-one 26s ease-in-out infinite alternate;
}

.nebula-two {
    bottom: -25rem;
    left: -15rem;
    background: var(--ui-color-primary-200);
    opacity: 0.3;
    animation: drift-two 32s ease-in-out infinite alternate;
}

.dark .nebula {
    background: var(--ui-color-primary-500);
    opacity: 0.22;
}

.dark .nebula-two {
    background: var(--ui-color-primary-400);
    opacity: 0.14;
}

.starfield {
    position: absolute;
    inset: 0;
}

.star {
    position: absolute;
    border-radius: 50%;
    animation: twinkle 5s ease-in-out infinite;
    will-change: opacity, transform;
    background: var(--ui-text-muted, #64748b);
    box-shadow: 0 0 4px var(--ui-text-muted, #64748b);
    opacity: 0.35;
}

.dark .star {
    background: var(--ui-text-highlighted, #fff);
    box-shadow: 0 0 4px var(--ui-text-highlighted, #fff);
    opacity: 0.6;
}

.shooting-star {
    position: absolute;
    width: 120px;
    height: 1px;
    opacity: 0;
    transform: rotate(-35deg);
    animation: shoot 9s ease-in infinite;
    background: linear-gradient(
        to right,
        transparent,
        var(--ui-color-primary-500),
        transparent
    );
}

.dark .shooting-star {
    background: linear-gradient(
        to right,
        transparent,
        var(--ui-color-primary-300),
        transparent
    );
}

.shooting-star-one {
    top: 20%;
    left: 60%;
    animation-delay: 2s;
}

.shooting-star-two {
    top: 55%;
    left: 15%;
    animation-delay: 6.5s;
    animation-duration: 12s;
}

.horizon {
    position: absolute;
    bottom: -60rem;
    left: 50%;
    translate: -50% 0;
    width: 140rem;
    aspect-ratio: 1;
    border-radius: 50%;
    border-top: 1px solid var(--ui-color-primary-300);
    opacity: 0.5;
    box-shadow: 0 -60px 120px -40px var(--ui-color-primary-300);
}

.dark .horizon {
    border-top-color: var(--ui-color-primary-400);
    opacity: 0.18;
    box-shadow: 0 -60px 120px -40px var(--ui-color-primary-500);
}

@keyframes drift-one {
    to {
        transform: translate(-6rem, 5rem) scale(1.1);
    }
}

@keyframes drift-two {
    to {
        transform: translate(6rem, -5rem) scale(1.15);
    }
}

@keyframes twinkle {
    0%,
    100% {
        opacity: 0.15;
        transform: scale(1);
    }
    50% {
        opacity: 1;
        transform: scale(1.4);
    }
}

@keyframes shoot {
    0% {
        opacity: 0;
        transform: translate(0, 0) rotate(-35deg);
    }
    10% {
        opacity: 1;
    }
    40% {
        opacity: 0;
        transform: translate(-40rem, 24rem) rotate(-35deg);
    }
    100% {
        opacity: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .hero-background *,
    .hero-background {
        animation: none !important;
    }
    .star {
        opacity: 0.6;
    }
}
</style>
