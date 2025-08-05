<script setup>
const props = defineProps(['pathCover'])
const { pathCover } = toRefs(props)

const emit = defineEmits(['update:pathCover', 'uploadCover', 'deleteCover'])
const supabase = useSupabaseClient()

const uploading = ref(false)
const files = ref()
const cover = ref('')

const downloadImage = async () => {
    try {
        if (pathCover.value) {

            const { data, error } = await supabase.storage.from('cover_letter').download(pathCover.value)
            if (error) throw error
            const pathComponents = pathCover.value.split('/');
            cover.value = pathComponents[pathComponents.length - 1];
        }
    } catch (error) {
        console.error('Error downloading image: ', error.message)
    }
}



const uploadCover = async (evt) => {
    files.value = evt.target.files;
    console.log(cover.value)
    try {
        uploading.value = true;

        if (!files.value || files.value.length === 0) {
            throw new Error('You must select a file to upload.');
        }

        const file = files.value[0];
        const filePath = `${new Date().valueOf()} ` + file.name;

        // Fetch existing cover letters
        const { data: existingCover, error: fetchError } = await supabase.storage.from('cover_letter').list();
        if (fetchError) throw fetchError;

        // Delete existing cover letter if it exists
        if (existingCover && existingCover.length > 0) {
            const { error: deleteError } = await supabase.storage.from('cover_letter').remove([cover.value]);

            if (deleteError) throw deleteError;
        }

        // Upload the new cover letter
        const { error: uploadError } = await supabase.storage.from('cover_letter').upload(filePath, file);
        if (uploadError) throw uploadError;

        emit('update:pathCover', filePath);
        emit('uploadCover');
    } catch (error) {
        alert(error.message);
    } finally {
        uploading.value = false;
    }
};

const deleteCover = async () => {
    try {
        if (cover.value) {
            console.log('Cover to delete:', cover.value);
            // Remove any leading/trailing spaces from the cover value
            const fileName = cover.value.trim();
            // Attempt to delete the cover file
            const { error } = await supabase.storage.from('cover_letter').remove([fileName]);
            if (error) {
                throw new Error('Deletion error: ' + error.message);
            }
            // Clear cover value after successful deletion
            cover.value = '';
            emit('update:pathCover', ''); // Update parent with empty path
            emit('deleteCover'); // Emit event for successful deletion
            console.log('Cover file deleted successfully:', fileName);
        } else {
            console.log('No cover file to delete');
        }
    } catch (error) {
        console.error('Error deleting cover file:', error.message);
    }
}




downloadImage()

watch(pathCover, () => {
    if (pathCover.value) {
        downloadImage()
    }
})
</script>

<template>
    <div class=" space-x-4 my-4 items-center">
        <p>Cover letter: <span>{{ cover.split(' ').slice(1).join(' ') }}</span></p>
        <label class="button primary  p-2 bg-purple-700 text-white rounded-lg" for="singleCover">
            {{ uploading ? 'Uploading ...' : 'Upload' }}
        </label>
        <button class="p-2 bg-red-500 text-white rounded-lg" @click="deleteCover">Delete cover</button>
        <input style="position: absolute; visibility: hidden;" type="file" id="singleCover" accept="application/pdf"
            @change="uploadCover" :disabled="uploading" />
    </div>
</template>