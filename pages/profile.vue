<script setup>

definePageMeta({
    middleware: ['auth']
})
const supabase = useSupabaseClient()

const loading = ref(true)
const resume = ref('')
const cover_url = ref('')
const fullName = ref('')

loading.value = true
const user = useSupabaseUser()

try {

    let { data } = await supabase
        .from('profiles')
        .select(`full_name, resume, cover_letter`)
        .eq('id', user.value.id)
        .single()

    if (data && user) {
        resume.value = data.resume
        cover_url.value = data.cover_letter
        fullName.value = data.full_name
    }
} catch (error) {
    console.log(error)
}



loading.value = false

async function updateProfile() {
    try {
        loading.value = true
        const user = useSupabaseUser()

        const updates = {
            id: user.value.id,
            full_name: fullName.value,
            updated_at: new Date(),
        }

        let { error } = await supabase.from('profiles').upsert(updates, {
            returning: 'minimal', // Don't return the value after inserting
        })

        if (error) throw error
    } catch (error) {
        alert(error.message)
    } finally {
        loading.value = false
    }
}

async function updateResume() {
    try {
        const user = useSupabaseUser()

        const updates = {
            id: user.value.id,
            resume: resume.value,
            updated_at: new Date(),
        }

        let { error } = await supabase.from('profiles').upsert(updates, {
            returning: 'minimal', // Don't return the value after inserting
        })

        if (error) throw error
    } catch (error) {
        alert(error.message)
    } finally {
        loading.value = false
    }
}

async function updateCover() {
    try {
        const user = useSupabaseUser()

        const updates = {
            id: user.value.id,
            cover_letter: cover_url.value,
            updated_at: new Date(),
        }

        let { error } = await supabase.from('profiles').upsert(updates, {
            returning: 'minimal', // Don't return the value after inserting
        })

        if (error) throw error
    } catch (error) {
        alert(error.message)
    } finally {
        loading.value = false
    }
}

async function deleteCoverFileIfExists(file) {
    loading.value = false

    try {
        const user = useSupabaseUser()
        const updates = {
            id: user.value.id,
            [file]: '',
            updated_at: new Date(),
        }
        let { error } = await supabase.from('profiles').upsert(updates, {
            returning: 'minimal', // Don't return the value after inserting
        })
        if (error) throw error
        loading.value = false

    } catch (error) {
        alert(error.message)
    }
}



</script>

<template>
    <form class="form-widget container mx-auto mt-10" @submit.prevent="updateProfile">
        <Resume v-model:path="resume" @upload="updateResume" @deleteResume="deleteCoverFileIfExists('resume')" />
        <Cover v-model:pathCover="cover_url" @uploadCover="updateCover"
            @deleteCover="deleteCoverFileIfExists('cover_letter')" />
        <div class=" flex flex-col space-y-4">

            <div class="flex space-x-2">
                <label for="email">Email:</label>
                <input id="email" type="text" :value="user.email" disabled />
            </div>
            <div class="flex space-x-2">
                <label for="fullName">Name</label>
                <input id="fullName" type="text" v-model="fullName" />
            </div>
        </div>

        <div>
            <input type="submit" class="button primary block p-2 bg-blue-500 text-white rounded"
                :value="loading ? 'Loading ...' : 'Update'" :disabled="loading" />
        </div>


    </form>
</template>