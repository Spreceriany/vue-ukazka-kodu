<template>
    <div class="py-24">
        <h2 class="text-6xl text-[#50b0ae] font-bold text-center mb-12">{{ blok.headline }}</h2>
        <div class="container mx-auto grid md:grid-cols-3 gap-12 my-12 place-items-start">
            <ProjectCard v-for="project in projects" :key="project.uuid" :project="project.content"
                :slug="project.full_slug" />
        </div>
    </div>
</template>
   
<script setup>
defineProps({ blok: Object })


const projects = ref(null)
const storyblokApi = useStoryblokApi()
const { data } = await storyblokApi.get('cdn/stories', {
    version: 'draft',
    starts_with: 'projects',
    is_startpage: false,
})
projects.value = data.stories

</script>