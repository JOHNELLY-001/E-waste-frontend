
<template>
    <div class="bg-gray-800">
        <section id="navbar">
            <NavBar/>
        </section>
      
        <section id="home">
            <HeroSection/>
        </section>
      
        <section id="services">
            <AboutServices/>
        </section>
      
        <section id="sales">
            <!-- <RequestPage/> -->
             <DashBoard/>
        </section>

        <section id="footer">
            <FooterBar/>
        </section>

    </div>

</template>

<script>
import HeroSection from '../views/heroSection.vue';
import FooterBar from '../components/FooterBar.vue';
import NavBar from '../components/NavBar.vue';
import AboutServices from '../views/AboutServices.vue';
import RequestPage from '../views/RequestPage.vue';
import DashBoard from '../components/dashBoard.vue';
    
export default {
    name: 'Home',
    components: {
        NavBar,
        HeroSection,
        AboutServices,
        RequestPage,
        DashBoard,
        FooterBar
    }
}
</script>