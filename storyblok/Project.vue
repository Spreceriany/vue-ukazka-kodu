<template>
  <div v-editable="blok">
    <v-lazy-image v-if="blok.image?.filename" :src="blok.image.filename + '/m/'"
      :src-placeholder="blok.image.filename + '/m/' + '/200x0/filters:quality(10)'" :alt="blok.image.alt"
      class="w-full h-[360px] lg:h-[550px] object-cover object-center" />
    <div class="container mx-auto mb-12">
      <h1 class="text-6xl text-[#50b0ae] font-bold mt-12 mb-4">{{ blok.title }}</h1>

      <p class=" text-2xl mb-4">{{ blok.description }}</p>

      <div v-html="resolvedRichText" class="prose"></div>
    </div>
    <div v-editable="props.blok" class=" bg-black container mx-auto">

      <StoryblokComponent v-for="blok in props.blok.stuff" :key="props.blok._uid" :blok="blok" />
    </div>

    <div class="container mx-auto mb-6">
      <a @click="scrollToAnchor" class=" rounded p-2 bg-purple-800 text-white"> apply Now</a>
    </div>

    <div class="flex flex-row gap-2 container mx-auto">
      <SocialShare v-for="network in ['facebook', 'twitter', 'linkedin', 'email']" :key="network" :network="network"
        :styled="true" :label="false" class="p-4 rounded-none" />
    </div>
    <DropFilePDF :project="projectData" ref="anchorElement" class="container mx-auto mt-10" />

  </div>
</template>
   
<script setup>
import VLazyImage from "v-lazy-image";

const props = defineProps({ blok: Object })
const projectData = ref(null)

const route = useRoute()
const storyName = route.params.slug[1]
const storyblokApi = useStoryblokApi()

const { data } = await storyblokApi.get(`cdn/stories/projects/${storyName}`)

projectData.value = data.story


const resolvedRichText = computed(() => renderRichText(props.blok.content))

useSeoMeta({
  title: props.blok.title + ' - Pangea Youth Network',
  ogTitle: props.blok.title + ' - Pangea Youth Network',
  description: props.blok.description,
  twitterTitle: props.blok.title + ' - Pangea Youth Network',
  twitterDescription: props.blok.description,
  twitterImage: props.blok.image.filename,
  twitterCard: props.blok.description
})

useHead({

  htmlAttrs: {
    lang: 'en',
  },
  meta: [
    { property: 'og:title', content: props.blok.title + ' - Pangea Youth Network' },
    { property: 'og:description', content: props.blok.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://nuxt.com' },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: props.blok.image.filename },
  ]
})

const anchorElement = ref(null);

const scrollToAnchor = () => {
  if (anchorElement.value) {
    const componentElement = anchorElement.value.$el; // Accessing the underlying DOM element
    componentElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};
</script>

<style>
.v-lazy-image {
  filter: blur(10px);
  transition: filter 0.7s;
}

.v-lazy-image-loaded {
  filter: blur(0);
}
</style>