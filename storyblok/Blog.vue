<template>
    <div v-editable="props.blok" class="">
        <h1>{{ props.blok.title }}</h1>
        <StoryblokComponent v-for="blok in props.blok.body" :key="blok._uid" :blok="blok" />
    </div>
</template>
     
<script setup>
const props = defineProps({ blok: Object, slug: String })


</script >
