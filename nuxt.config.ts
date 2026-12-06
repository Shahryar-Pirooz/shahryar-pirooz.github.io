// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/ui",
    "@nuxt/image",
    "@nuxtjs/seo",
    "motion-v/nuxt",
  ],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.css"],
  motionV: {
    directives: true,
  },
  app: {
    baseURL: "/",
  },
  site: {
    url: "https://shahryar-pirooz.github.io",
    name: "Shahryar Pirooz — Personal Website & Blog",
    description:
      "Personal website and blog of Shahryar Pirooz, covering software engineering, frontend development, backend development, and technology.",
  },
});
