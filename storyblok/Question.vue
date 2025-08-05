<template>
    <div class=" mx-auto mt-4">
        <article class="question p-4">
            <header>
                <h4 @click="toggleAccordion" class="question-title w-full">
                    {{ title }}
                </h4>
                <button class="btn" @click.stop="toggleAccordion">
                    <svg v-show="expanded" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                    </svg>
                    <svg v-show="!expanded" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                </button>
            </header>
            <div :style="contentStyle" class="content">
                <div :style="infoStyle" class="info" v-html="resolvedRichText"></div>
            </div>
        </article>
    </div>
</template>
  
<script setup>

const props = defineProps({ title: String, info: Object, expanded: Boolean });
const emit = defineEmits(['toggleAccordion']); // Define the toggleAccordion event

const contentStyle = computed(() => {
    return { "max-height": props.expanded ? "100px" : 0 };
});

const infoStyle = computed(() => {
    return { opacity: props.expanded ? 1 : 0 };
});

const resolvedRichText = computed(() => renderRichText(props.info));

function toggleAccordion() {
    // Emit the toggleAccordion event to notify the parent component
    emit('toggleAccordion', props.expanded ? null : true);
}
</script>
  
  
  
<style>
.question {

    border: 2px solid grey;

    border-radius: var(--radius);
    box-shadow: var(--light-shadow);
}

.question h4 {
    text-transform: none;
    line-height: 1.5;
}

.question p {
    margin-bottom: 0;

}

.question header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.question header h4 {
    margin-bottom: 0;
}

.btn {
    background: transparent;
    border-color: transparent;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    cursor: pointer;
    margin-left: 1rem;
    align-self: center;
    min-width: 2rem;
    z-index: 1;
}

.question-title {
    cursor: pointer;
}

.content {
    max-height: 0;
    transition: max-height 0.2s ease-out;
}

.info {
    z-index: -1;
    opacity: 0;
    transition: opacity 0.2s ease-out;
}
</style>