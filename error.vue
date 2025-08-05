<template>
    <div class="min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-5rem)] flex flex-col">
        <Header />

        <div class="flex-1 px-4 py-16 bg-white sm:px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
            <div class="mx-auto max-w-max">
                <section class="sm:flex">
                    <p class="text-4xl font-semibold text-primary-500 sm:text-5xl">404</p>
                    <div class="sm:ml-6">
                        <div class="sm:border-l sm:u-border-gray-200 sm:pl-6">
                            <h1 class="text-4xl font-semibold tracking-tight u-text-gray-900 sm:text-5xl">Page not found
                            </h1>
                            <p class="mt-1 text-xl u-text-gray-500">Page not found</p>
                        </div>
                        <div @click="handleError" class="flex gap-3 mt-10 sm:border-l sm:border-transparent sm:pl-6"><button
                                class="app-button pv-wQiJy3 pc-Uk8sOe" type="button"><span>Go back home</span></button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    error: Object
})

const handleError = () => clearError({ redirect: '/' })
</script>