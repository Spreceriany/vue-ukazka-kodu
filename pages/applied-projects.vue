<template>
    <div v-for="project in appliedProjects" :key="project._uid">
        <!-- <div v-for="item in project"> {{ item.content }}</div> -->
        <ProjectCard v-for="item in project" :key="item.uuid" :project="item.content" :slug="item.full_slug" />

    </div>
</template>
<script setup>
import ProjectCard from '~/components/ProjectCard.vue';
const route = useRoute()
definePageMeta({
    middleware: ['auth']
})

console.log(route)

const supabase = useSupabaseClient()
const user = useSupabaseUser()
const appliedProjects = ref([])

function formatString(inputString) {
    return 'projects/' + inputString.toLowerCase().replace(/ /g, "-");
}

// Example usage:




try {

    let { data } = await supabase
        .from('applied_projects')
        .select('project_info')
        .eq('user_id', user.value.id)
    if (data && data.length > 0) {
        appliedProjects.value = data.map(item => item.project_info)
    } else {
        console.log('No project info found for the user.')
    }
} catch (error) {
    console.log(error)
}


</script>
<style></style>