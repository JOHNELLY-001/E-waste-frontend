<template>
    <div id="signup" class="max-w-xs mx-auto mt-10 mb-4 p-6 bg-gray-400 rounded-xl shadow-md">
        <h2 class="text-2xl font-bold mb-1 text-center font-sans">Sign Up</h2>
        <p class="flex justify-center mb-3">Sign up to create a new account</p>
        <form @submit.prevent="handleSubmit">
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="name">First Name</label>
            <input
            v-model="form.fname"
            type="text"
            id="fname"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="name">Last Name</label>
            <input
            v-model="form.lname"
            type="text"
            id="lname"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="email">Email</label>
            <input
            v-model="form.email"
            type="email"
            id="email"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="phone">Phone Number</label>
            <input
            v-model="form.phone"
            type="tel"
            id="phone"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="address">Location</label>
            <input
            v-model = "form.location"
            type="text"
            id="location"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="password">Password</label>
            <input
            v-model="form.password"
            type="password"
            id="password"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <div class="mb-4">
            <label class="block text-gray-900 mb-2" for="password">Confirm Password</label>
            <input
            v-model="form.confirmpassword"
            type="password"
            id="confirm-password"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
            />
        </div>
        <button
            type="submit"
            class="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-500 transition-colors shadow-lg"
        >
            Sign Up
        </button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'Signup',
    data() {
        return {
            form: {
                fname: '',
                lname: '',
                location: '',
                phone: '',
                email: '',
                password: '',
                confirmpassword: ''
            }
        };
    },
    methods: {
        async handleSubmit() {
            if (!this.form.fname || !this.form.lname || !this.form.email || !this.form.phone || !this.form.location || !this.form.password || !this.form.confirmpassword) {
                alert("Please fill in all fields.");
                return;
            }
            if (this.form.password !== this.form.confirmpassword) {
                alert('Password mis-match, Please re-enter your password!');
                return;
            }
            try {
                const response = await fetch('https://your-backend-api.com/api/signup', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(this.form)
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                alert('Sign up successful!');
                // Optionally, redirect to another page or clear the form
                if (response.ok) {
                    this.$router.push('/welcome'); // Adjust the route as needed
                }

                this.form = {
                    name: '',
                    location: '',
                    phone: '',
                    email: '',
                    password: ''
                };
            } catch (error) {
                console.error('There was a problem with the sign-up request:', error);
                alert('Sign up failed. Please try again later.');
            }
        }
    }
};

</script>