// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
    },
  },
  nitro: {
    prerender: {
      concurrency: 1,
    },
  },

  modules: [
    ["@storyblok/nuxt", { accessToken: process.env.STORYBLOK_API_KEY }],
    ["@nuxtjs/tailwindcss"],
    ["nuxt-newsletter"],
    ["@nuxtjs/supabase"],
    ["@stefanobartoletti/nuxt-social-share"],
    ["@nuxtjs/google-fonts"],
  ],
  supabase: {
    redirect: false,
  },
  css: ["@/assets/css/main.css"],

  newsletter: {
    mailchimp: {
      apiKey: process.env.MAILCHIMP_API_KEY,
      serverPrefix: process.env.MAILCHIMP_SERVER_PREFIX,
      audienceId: process.env.MAILCHIMP_AUDIENCE_ID,
      component: true,
    },
  },
  generate: {
    fallback: true,
  },

  googleFonts: {
    families: {
      Signika: true,
      Oxygen: true,
    },
  },
  devtools: { enabled: true },

  devServer: {
    https: {
      key: "localhost-key.pem",
      cert: "localhost.pem",
    },
  },

  runtimeConfig: {
    MAILHOST: process.env.MAILHOST,
    MAILPORT: process.env.MAILPORT,
    MAILUSER: process.env.MAILUSER,
    MAILPASSWORD: process.env.MAILPASSWORD,
    CONTACTMAIL: process.env.CONTACTMAIL,
  },
});
