<template>
  <div v-editable="props.blok">
    <StoryblokComponent v-for="blok in props.blok.body" :key="blok._uid" :blok="blok" />
  </div>
</template>
   
<script setup>
const props = defineProps({ blok: Object, slug: String })
const router = useRouter();
const currentRoute = router.currentRoute;
const slug = currentRoute.value.params?.slug[0];
const capitalizedSlug = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) + ' - Pangea Youth Network' : 'Home - Pangea Youth Network';


useSeoMeta({
  title: capitalizedSlug,
  ogTitle: capitalizedSlug,
  description: props.blok.description || 'description',
  twitterTitle: capitalizedSlug,
  twitterDescription: props.blok.description || 'description',
  twitterImage: props.blok.image?.filename || 'https://a.storyblok.com/f/252581/3447x1875/937ee6e495/logo-text.png',
  twitterCard: 'Pangea Youth Network'
})

useHead({
  htmlAttrs: {
    lang: 'en',
  },

  meta: [
    { property: 'og:title', content: capitalizedSlug },
    { property: 'og:description', content: 'Desc' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://nuxt.com' },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: props.blok.image?.filename || 'https://a.storyblok.com/f/252581/3447x1875/937ee6e495/logo-text.png' },
  ]
})
</script>