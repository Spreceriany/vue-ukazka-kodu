<template>
    <div class="min-h-screen relative flex flex-col items-center justify-center">
        <div class="absolute inset-0 z-0 ">
            <img :src=blok.image.filename alt="" class=" w-full h-full object-cover">
            <div class="hero-overlay"></div>

        </div>
        <div class="container mx-auto lg:ml-60 flex flex-col z-10 px-4 -mt-60">
            <h1 class="text-6xl mb-8">{{ blok.title }}</h1>
            <h2>{{ blok.description }}</h2>
        </div>
    </div>
</template>

<script setup>
defineProps({ blok: Object })

</script>

<style>
.hero-overlay {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgb(255, 255, 255);
    background: linear-gradient(90deg, rgba(255, 255, 255, 1) 18%, rgba(254, 189, 189, 0) 87%);

}
</style>