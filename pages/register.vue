<template>
    <div class="flex min-h-full flex-1 flex-col justify-center items-center px-6 py-12 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-sm">
            <img class="mx-auto  h-20 md:h-28 w-auto" src="../assets//img/logo-text.png" alt="Your Company" />
            <h2 class="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                Sign Up to your account
            </h2>
        </div>

        <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form class="space-y-3" @submit.prevent="handleRegister()">
                <div>
                    <label for="email" class="block text-sm font-medium leading-6 text-gray-900">Email address</label>
                    <div class="mt-2">
                        <input v-model="email" id="email" name="email" type="email" autocomplete="email" required=""
                            class="block w-full pl-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                    </div>
                </div>

                <div>
                    <div class="flex items-center justify-between">
                        <label for="password" class="block text-sm font-medium leading-6 text-gray-900">Password</label>
                        <div class="text-sm">
                            <a href="#" class="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
                        </div>
                    </div>
                    <div class="mt-2">
                        <input v-model="password" id="password" name="password" type="password"
                            autocomplete="current-password" required=""
                            class="block pl-2 w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6" />
                    </div>
                </div>

                <NuxtLink to="/signin" class=" inline-block"> Already a member? login</NuxtLink>

                <div>
                    <p></p>
                    <button type="submit"
                        class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                        Sign up
                    </button>
                </div>
                <div>
                    <p></p>

                </div>

                <p v-if="successMsg">
                    {{ successMsg }}
                </p>
                <p v-if="errorMsg">
                    {{ errorMsg }}
                </p>
            </form>

            <div>
                or
            </div>

            <button type="submit" @click="signInWithOAuth()"
                class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                Sign up with google
            </button>
        </div>
    </div>
</template>

<script setup>
const client = useSupabaseClient();

const email = ref("");
const password = ref(null);
const errorMsg = ref(null);
const successMsg = ref(null);

const handleRegister = async () => {
    try {
        const { data, error } = await client.auth.signUp({
            email: email.value,
            password: password.value,
        });
        if (error) throw error;
        successMsg.value = "Check your email to confirm your account";
    } catch (error) {
        errorMsg.value = error.message;
    }
};

const signInWithOAuth = async () => {
    const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
    })
    if (error) console.log(error)
}

</script>
