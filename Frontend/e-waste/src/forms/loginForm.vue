<template>
    <div id="login" class="max-w-xs mx-auto mt-8 p-6 bg-gray-400 rounded-lg shadow-lg mb-4">
        <h2 class="text-2xl font-bold mb-4 text-center font-sans">Sign In</h2>
        <form @submit.prevent="handleSubmit" class="mb-6">
            <div class="mb-3">
                <label class="block text-gray-900 mb-2" for="email">Email</label>
                <input 
                type="email"
                v-model="SigninForm.email"
                id="signin-email"
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
                required
                />
            </div>
            <div class="mb-3">
                <label class="block text-gray-900 mb-2" for="password">Password</label>
                <input 
                type="password"
                id="signin-password"
                v-model="SigninForm.password"
                class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
            </div>
            <button 
            type="submit" 
            class="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-500 transition-colors shadow-lg"
            > Sign in</button>
        </form>
        <div class="text-gray-700 flex justify-center">
            <p>Don't have an account? <span class="text-blue-600 font-semibold text-sm underline"><router-link to="signup">Sign Up</router-link></span> </p>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

// const router = useRouter();

export default {
    name: "Login",
    data() {
        return {
            SigninForm: {
                email: '',
                password: ''
            }
        };
    },
    
    methods: {
        async handleSubmit() {
            if (!email || !password ) {
                alert("All fields are required");
                return;
            }

            try {
                const response = await fetch('http://locahost:3000/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.SigninForm)
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                alert('Sign In successfully');

                if (response.ok) {
                    router.push('/sell-inquiries');
                }
            }
            catch (error) {
                
                console.error('There was an error from the server', error);
                alert('Sign up failed due to server error')
            }
        }
    }
}
</script>