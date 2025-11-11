<template>
    <!-- <div class="bg-black flex items-center flex-col pt-2 font-serif pb-4">
        <div class="text-teal-300 text-2xl">
            <p>Our Services</p>
        </div>

        <div class="grid lg:grid-cols-3 md:grid-cols-2 gap-6 pt-4">
            <div v-for="(Service, index) in ourServices" :key="index" class="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-102 transform transition duration-300 p-4">
                <img :src="Service.image" :alt="Service.title" class="w-full h-40 object-cover p-2">
                <div class="p-2">
                    <h4 class="text-lg font-bold text-gray-200">{{ Service.title }}</h4>
                    <p class="text-gray-400 mt-2">{{ Service.description }}</p>
                </div>
            </div>
        </div>
    </div> -->

    <section id="services" class="py-10 px-6 text-center">
      <h3 class="text-3xl font-bold text-emerald-400 mb-8">Our Services</h3>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(service, index) in ourServices" :key="index"
             class="bg-gray-900 rounded-xl shadow-lg p-4 px-8 hover:scale-105 transition transform duration-300">
          <img :src="service.image" :alt="service.title"
               class="w-full h-60 object-cover rounded-lg mb-4">
          <h4 class="text-xl font-semibold text-white mb-2">{{ service.title }}</h4>
          <p class="text-gray-400 text-sm">{{ service.description }}</p>
        </div>
      </div>
    </section>
</template>

<script>
import axios from 'axios';
import market from '../assets/milestone.avif';
import donate from '../assets/donate.avif';
import minister from '../assets/minister.png'

export default {
    data () {
        return {
            Services: [],
            ourServices: [
                {
                    title: 'MarketPlace',
                    description: 'Sell and buy discarded electronic devices',
                    image: market,
                },
                {
                    title: 'Fix & Repair',
                    description: 'Sell and buy discarded electronic devices',
                    image: donate,
                },
                {
                    title: 'Reusability tips',
                    description: 'Sell and buy discarded electronic devices',
                    image: minister,
                },
                {
                    title: 'Fix & Repair',
                    description: 'Sell and buy discarded electronic devices',
                    image: donate,
                },
            ]
        }
    },
    async mounted() {
        const response = await axios.get("");
        this.Services = response.data;
    }
}
</script>