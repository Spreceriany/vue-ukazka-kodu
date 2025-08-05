<template>
    <div class=" container mx-auto mt-10" v-editable="blok">
        <Question v-for="(question, index) in props.blok.question_list" :key="question._uid" :title="question.question"
            :info="question.description" :expanded="expandedIndex === index" @toggleAccordion="toggleAccordion(index)" />
    </div>
</template>
  
<script setup>

const props = defineProps({ blok: Object });

const expandedIndex = ref(null);

function toggleAccordion(index) {
    expandedIndex.value = expandedIndex.value === index ? null : index;
}
</script>