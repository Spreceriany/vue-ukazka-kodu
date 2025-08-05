<template>
    <li class="  text-primary  flex flex-col justify-center link relative h-16">
        <NuxtLink :to="menu_link">{{ menu_link_name }}</NuxtLink>
        <div v-if="expandend" class="absolute top-0 expanded">

            <NuxtLink :to="`/${item.link.story.url}`" v-for="item in expandend" :key="item._uid" class=" text-primary">
                {{ item.link.story.name
                }}
            </NuxtLink>
        </div>
    </li>
</template>

<script setup>
const props = defineProps({ menu_link: String, menu_link_name: String, expandend: Array });
</script>

<style scoped>
.router-link-active {
    @apply underline underline-offset-4 decoration-4 decoration-[#50b0ae];
}

.expanded {
    @apply hidden absolute top-14 left-0;
}

.link:hover .expanded {
    @apply flex flex-col
}
</style>