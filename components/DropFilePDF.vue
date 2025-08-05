<template>
    <form @submit.prevent="submit(form)">
        <div class="drag-drop " :class="{ 'drag-over': isDragging }" @dragover.prevent="dragover"
            @dragleave.prevent="dragleave" @drop.prevent="drop">
            <label class="file-input-label w-full min-h-[70px] flex items-center justify-center text-center cursor-pointer"
                :class="fileCountExceeded ? ' disabled' : ''">
                <input ref="fileInput" accept=".pdf" type="file" multiple style="display: none;" @change="onChange" />
                <p v-if="!isDragging">Drag & drop files here or click to browse</p>
                <p v-else>Drop files here</p>
            </label>


        </div>
        <ul v-if="files.length > 0">
            <li v-for="(file, index) in files" :key="index">
                {{ file.file.name }} ({{ formatSize(file.file.size) }})
                <button @click="deleteFile(index)">Delete</button>
            </li>
        </ul>
        <p v-if="fileSizeExceeded">File size exceeds the 3MB limit.</p>
        <p v-if="fileCountExceeded">Maximum of two files allowed.</p>
        <p v-if="showPDFWarning">Only PDF files are allowed</p>
        <div class="input-wrapper">
            <label for="email">E-Mail:</label>
            <input required v-model="form.email" type="email" name="email" />
        </div>
        <div class="input-wrapper">
            <label for="name">Name: </label>
            <input required v-model="form.name" type="text" name="name" />
        </div>
        <div class="input-wrapper">
            <label for="subject">Betreff</label>
            <input v-model="form.subject" type="text" name="subject" />
        </div>
        <div class="input-wrapper">
            <label for="message">Nachricht</label>
            <textarea required v-model="form.message" type="text" name="message"></textarea>
        </div>
        <button type="submit">
            <template v-if="waiting">Laden</template>
            <template v-if="!waiting">Abschicken</template>
        </button>


        <p v-if="errors">🔥 Erroor</p>
        <p v-if="succsess">📩 Send!</p>
    </form>
</template>
<script setup>



const isDragging = ref(false);
const files = ref([]);
const fileSizeExceeded = ref(false);
const fileCountExceeded = ref(false);
const showPDFWarning = ref(false)
const errors = ref(false);
const succsess = ref(false);
const waiting = ref(false);

const form = ref({
    name: '',
    email: '',
    subject: '',
    message: '',
    base64One: '',
    base64Two: '',
    filenameOne: '',
    filenameTwo: '',
});

const supabase = useSupabaseClient()


const resume_path = ref('')
const cover_path = ref('')
const props = defineProps({ project: Object })

const user = useSupabaseUser()

const newProjectInfo = ref(null)
const appliedProjects = ref([])

const alreadyAppliedProject = ref(true)

newProjectInfo.value = props.project


try {
    // Check if the user is logged in
    if (user && user.value) {
        let { data } = await supabase
            .from('profiles')
            .select(`full_name, email, resume, cover_letter`)
            .eq('id', user.value.id)
            .single()

        if (data) {
            // Assuming username, resume_path, and cover_path are ref objects
            form.value.name = data.full_name
            resume_path.value = data.resume
            cover_path.value = data.cover_letter
            form.value.email = data.email
        }

        try {
            const { data, error } = await supabase
                .from('applied_projects')
                .select('project_info')
                .eq('user_id', user.value.id)

            if (error) {
                throw error
            }

            if (data && data.length > 0) {
                appliedProjects.value = data.map(item => item.project_info)
            } else {
                console.log('No project info found for the user.')
            }
        } catch (error) {
            console.error('Error fetching project info:', error.message)
            // Handle error appropriately
        }
    }
} catch (error) {
    console.error('Error:', error);
}





const downloadImage = async (from, path) => {
    if (user.value) {

        try {
            if (path) {
                const { data, errorCover } = await supabase.storage.from(from).download(path)
                if (errorCover) {
                    console.error('Error downloading image:', errorCover.code, errorCover.message);
                } else {
                    const pathComponents = path.split('/');
                    path = pathComponents[pathComponents.length - 1];
                    convertToBase64(data, path)
                }
            }
        } catch (errorCover) {
            console.error('General error:', errorCover.message);
        }
    }
}

downloadImage('resume', resume_path.value)
downloadImage('cover_letter', cover_path.value)




const dragover = (e) => {
    e.preventDefault();
    isDragging.value = true;
};

const dragleave = () => {
    isDragging.value = false;
};

const drop = (e) => {
    e.preventDefault();
    isDragging.value = false;
    const droppedFiles = Array.from(e.dataTransfer.files);
    validateAndAddFiles(droppedFiles);
};

const fileInput = ref(null);



const onChange = () => {
    const inputFiles = Array.from(fileInput.value.files);
    validateAndAddFiles(inputFiles);
    fileInput.value.value = ''; // Clear the input value
};

const validateAndAddFiles = async (newFiles) => {
    for (const file of newFiles) {
        if (file.type === 'application/pdf') { // Check if the file is a PDF
            if (file.size <= 3 * 1024 * 1024) {
                if (files.value.length < 2) {
                    if (user.value) {
                        if (!resume_path.value) {

                            await convertToBase64(file, resume_path.value);
                        }
                        if (!cover_path.value) {
                            await convertToBase64(file, cover_path.value);
                        }
                    } else {
                        await convertToBase64(file)
                    }
                    showPDFWarning.value = false
                    fileSizeExceeded.value = false;
                    fileCountExceeded.value = false;
                } else {
                    fileCountExceeded.value = true;
                }
            } else {
                fileSizeExceeded.value = true;
            }
        } else {
            showPDFWarning.value = true
            // Handle non-PDF files here, e.g., display an error message
            console.log(`File '${file.name}' is not a PDF and will not be added.`);
        }
    }
};

const convertToBase64 = (file, pathRef) => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        if (file instanceof Blob && pathRef && user) {
            const pathComponents = pathRef.split('/');
            const fileName = pathComponents[pathComponents.length - 1];
            file = new File([file], fileName.split(' ').slice(1).join(' '), { lastModified: new Date() });
        }

        reader.onload = () => {
            files.value.push({
                file: file,
                base64: reader.result.split(',')[1],
            });
            resolve();
        };
    });
};




const deleteFile = (index) => {
    files.value.splice(index, 1);
};

const formatSize = (bytes) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 Byte';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    return Math.round((bytes / Math.pow(1024, i))) + ' ' + sizes[i];
};




const submit = async (form) => {
    //check if the user is logged in, checks first
    if (files.value[0] && files.value[0].base64 && files.value[0].file.name) {

        form.base64One = files.value[0].base64;
        form.filenameOne = files.value[0].file.name;
    }

    if (files.value[1] && files.value[1].base64 && files.value[1].file.name) {
        form.base64Two = files.value[1].base64;
        form.filenameTwo = files.value[1].file.name;
    }

    form.projectName = newProjectInfo.value.name

    if (user.value) {
        waiting.value = true;


        await addToAppliedProjects().then(async () => {
            if (alreadyAppliedProject.value) {
                console.log(alreadyAppliedProject.value)
                await $fetch('https://localhost:3000/api/contact', {
                    method: 'POST',
                    body: form,
                })
                    .then(async () => {
                        await $fetch('https://localhost:3000/api/receipt', {
                            method: 'POST',
                            body: form
                        }),
                            errors.value = false;
                        succsess.value = true;
                        waiting.value = false;
                        form.value = {
                            name: '',
                            email: '',
                            subject: '',
                            message: '',
                            base64One: '',
                            base64Two: '',
                            filenameOne: '',
                            filenameTwo: '',
                        };
                    })
                    .catch(() => {
                        errors.value = true;
                        succsess.value = false;
                        waiting.value = false;
                    });
            } else {
                waiting.value = false;
            }
        })
    } else {
        waiting.value = true
        await $fetch('https://localhost:3000/api/contact', {
            method: 'POST',
            body: form,
        })
            .then(async () => {
                await $fetch('https://localhost:3000/api/receipt', {
                    method: 'POST',
                    body: form
                }),
                    errors.value = false;
                succsess.value = true;
                waiting.value = false;
                form.value = {
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                    base64One: '',
                    base64Two: '',
                    filenameOne: '',
                    filenameTwo: '',
                };
            })
            .catch(() => {
                errors.value = true;
                succsess.value = false;
                waiting.value = false;
            });
    }


}


const addToAppliedProjects = async () => {
    try {

        const existingProjectInfo = appliedProjects.value.flat()

        if (existingProjectInfo.length === 0) {
            console.log('jeden')
            await supabase
                .from('applied_projects')
                .insert([{ user_id: user.value.id, project_info: [newProjectInfo.value] }])
        } else {
            const isDuplicate = existingProjectInfo.some(info =>
                info.uuid === newProjectInfo.uuid
            )

            if (!isDuplicate) {
                const updatedProjectInfo = [...existingProjectInfo, newProjectInfo.value]

                await supabase
                    .from('applied_projects')
                    .update({ project_info: updatedProjectInfo })
                    .eq('user_id', user.value.id)
            } else {
                alreadyAppliedProject.value = false
                console.log('Project info already exists for the user.')
            }
        }

        return alreadyAppliedProject
    } catch (error) {
        console.error('Error adding project info:', error.message)
        // Handle error appropriately
    }
}

</script>
  
<style scoped>
.drag-drop {
    border: 2px dashed #ccc;
    text-align: center;
    cursor: pointer;
}

.drag-over {
    background-color: #f0f0f0;
}

ul {
    list-style-type: none;
    padding: 0;
}

li {
    margin: 5px 0;
}
</style>
  