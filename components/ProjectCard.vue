<template>
    <NuxtLink :to="'/' + slug" v-editable="project"
        class="w-full h-full bg-[#f7f6fd] rounded-[5px] text-center overflow-hidden">
        <img :src="project.image.filename + '/m/600x0'" :alt="project.image.alt"
            class="w-full h-48 xl:h-72 object-cover pointer-events-none" />
        <div class="p-4">
            <h3 class="text-xl text-[#1d243d] font-bold mb-3">
                {{ project.title }}
            </h3>
            <div v-html="resolvedRichText" class="line-clamp-4">

            </div>

        </div>


    </NuxtLink>
</template>
   
<script setup>
const props = defineProps({ project: Object, slug: String })
const resolvedRichText = computed(() => renderRichText(props.project.content))

</script>