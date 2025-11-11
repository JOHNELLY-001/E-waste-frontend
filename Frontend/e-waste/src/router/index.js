import { createRouter, createWebHistory } from 'vue-router';
import login from '../forms/loginForm.vue';
import signup from '../forms/signupForm.vue';
import landingpage from '../home/landingPage.vue';

const routes = [
    { path: '/', name: 'Home', component: landingpage },
    { path: '/login', name: 'Login', component: login},
    { path: '/signup', name: 'Signup', component: signup },

];

const router = createRouter({
    history: createWebHistory(),
    routes
}
)

export default router;