<template>
    <div class="min-h-screen bg-amber-50 max-w-full p-6">
        <div class="grid lg:grid-cols-4 md:grid-cols-3 gap-2 grid-cols-2 ">
            <div v-for="(item, index) in gadgets" :key="index" class="bg-white rounded-2xl shadow-lg p-2">
                <img :src="item.item_pic" :alt="item_name" class="rounded-md object-cover mb-2">
                <h4 class="font-semibold">{{ item.item_name }}</h4>
                <p class="text-sm">{{ item.item_desc }}</p>
                <div class="flex justify-between px- mt-2">
                    <p class="text-xs font-bold text-emerald-500 italic">{{ item.item_price }}</p>
                    <button class="text-xs font-bold pr-2 p-1 bg-emerald-500 rounded-lg text-white"><router-link to="/">Details</router-link></button>
                </div>
            </div>

        </div>

    </div>
</template>

<script>
import image from '../assets/milestone.avif'
export default {
    data () {
        return {
            gadgets: [
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                },
                {
                    item_name: 'Projets one',
                    item_pic: image,
                    item_desc: 'The best way to start a company involves the recruitement process',
                    item_price: '$35,000/=',
                }
            ]
        }
    }
}
</script>