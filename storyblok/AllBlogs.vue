<template></template>

<script setup>
defineProps({ blok: Object })


const blogs = ref(null)
const storyblokApi = useStoryblokApi()
const { data } = await storyblokApi.get('cdn/stories', {
    version: 'draft',
    starts_with: 'blogs',
    is_startpage: false,
})
blogs.value = data.stories

console.log(blogs.value)
</script>