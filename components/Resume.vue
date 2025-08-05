<script setup>
const props = defineProps(['path'])
const { path } = toRefs(props)

const emit = defineEmits(['update:path', 'upload', 'deleteResume'])
const supabase = useSupabaseClient()

const uploading = ref(false)
const files = ref()
const resume = ref('')
const downloadImage = async () => {
    try {
        // Check if path.value is not null or undefined
        if (path.value) {
            const { data, error } = await supabase.storage.from('resume').download(path.value)
            if (error) throw error
            const pathComponents = path.value.split('/');
            resume.value = pathComponents[pathComponents.length - 1];

        } else {

        }
    } catch (error) {
        console.error('Error downloading image: ', error.message)
    }
}

const uploadAvatar = async (evt) => {
    files.value = evt.target.files
    try {
        uploading.value = true

        if (!files.value || files.value.length === 0) {
            throw new Error('You must select a file to upload.')
        }

        const file = files.value[0]
        const filePath = `${new Date().valueOf()} ` + file.name

        // Check if a resume already exists
        const { data: existingResume, error: fetchError } = await supabase.storage.from('resume').list()
        if (fetchError) throw fetchError
        if (existingResume && existingResume.length > 0) {
            // Delete the existing resume
            const { data: data, error: deleteError } = await supabase.storage.from('resume').remove([existingResume[0].name])
            if (deleteError) throw deleteError
        }

        // Upload the new resume
        const { error: uploadError } = await supabase.storage.from('resume').upload(filePath, file)
        if (uploadError) throw uploadError

        emit('update:path', filePath)
        emit('upload')
    } catch (error) {
        alert(error.message)
    } finally {
        uploading.value = false
    }
}

const deleteResume = async () => {
    try {
        if (resume.value) {
            console.log('Resume to delete:', resume.value);
            // Remove any leading/trailing spaces from the cover value
            const fileName = resume.value.trim();
            // Attempt to delete the cover file
            const { error } = await supabase.storage.from('resume').remove([fileName]);
            if (error) {
                throw new Error('Deletion error: ' + error.message);
            }
            // Clear cover value after successful deletion
            resume.value = '';
            emit('update:path', ''); // Update parent with empty path
            emit('deleteResume'); // Emit event for successful deletion
            console.log('Cover file deleted successfully:', fileName);
        } else {
            console.log('No cover file to delete');
        }
    } catch (error) {
        console.error('Error deleting cover file:', error.message);
    }
}



downloadImage()

watch(path, () => {
    if (path.value) {
        downloadImage()
    }
})
</script>

<template>
    <div class=" space-x-4 items-center">
        <p>Resume: <span>{{ resume.split(' ').slice(1).join(' ') }}</span></p>
        <label class="button primary  p-2 bg-purple-700 text-white rounded-lg" for="single">
            {{ uploading ? 'Uploading ...' : 'Upload' }}
        </label>
        <button class="p-2 bg-red-500 text-white rounded-lg" @click="deleteResume">Delete cover</button>
        <input style="position: absolute; visibility: hidden;" type="file" id="single" accept="application/pdf"
            @change="uploadAvatar" :disabled="uploading" />
    </div>
</template>