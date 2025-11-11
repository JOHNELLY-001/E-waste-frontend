<template>
    <!-- <div class="bg-black items-center flex flex-col font-serif pb-10 px-2.5">

        <div class="text-2xl p-2 text-teal-300 font-bold font-serif mt-2">
            <p>Sell Inquiries</p>
        </div>

        
        <div class="flex flex-col ">
            <h2 class="text-center text-lg text-white pb-1 font-mono">How it works</h2>
            <div class="px-1">
                <li class="p-1 text-white space-y-1.5 rounded-xl">Fill and submit the sell device Inquiries</li>
                <li class="p-1 text-white space-y-1.5 rounded-xl">Connect with the buyer</li>
                <li class="p-1 text-white space-y-1.5 rounded-xl">Checking device condition and price negotiation</li>
                <li class="p-1 text-white space-y-1.5 rounded-xl">Complete your transactions</li>
            </div>
        </div>
        
        <div class=" bg-gray-800 mt-2 p-4 rounded-2xl flex flex-col items-center md:px-20 lg:px-40">
            
            <form @submit.prevent="uploadFile" enctype="multipart/form-data" class="flex flex-col text-white items-center space-y-4">
                
                <div class="flex flex-col items-start space-y-4">
                    <div class="space-x-3">
                        <label for="devices">Device</label>
                        <input type="text" name="" id="" v-model="form.device" placeholder="Electronic device" required class="border rounded-lg ">
                    </div>
    
                    
                    <div class="space-x-3">
                        <label for="description">Problem</label>
                        <input type="text" v-model="form.description" placeholder="Problem description" required class="border rounded-lg">
                    </div>
                    
                    <div class="space-x-3">
                        <label for="location">location</label>
                        <input type="text" v-model="form.location" placeholder="Enter your location" required class="border rounded-lg">
                    </div>

                    <div class="space-x-3">
                        <label for="contacts">Contacts</label>
                        <input type="number" v-model="form.contacts" placeholder="Enter phone number" required class="border rounded-lg">
                    </div>
                    
                    <div class="space-x-3 flex flex-col space-y-3">
                        <label for="picture">Attach devices Photo:</label>
                        <input type="file" name="" id="" @change="handleFile" required class="border">      
                    </div>
                </div>
                
                <div>
                    <button type="submit" class="hover:bg-transparent border rounded-lg px-1 bg-emerald-600" :disabled="uploading">Submit</button>
                </div>
            </form>
        </div>
        
        <div class="text-green-500 text-center text-sm pt-2 px-4">
            <p>The selling price will be negotiated after checking the device's conditions</p>
        </div>

    </div> -->


       <section id="sales" class="bg-gray-900 py-12 px-6 text-center rounded-t-3xl shadow-inner">
      <h3 class="text-3xl font-bold text-emerald-400 mb-6">Sell Inquiries</h3>

      <div class="max-w-xl mx-auto text-left">
        <h4 class="text-white font-semibold mb-2 text-lg">How it works</h4>
        <ul class="list-disc list-inside text-gray-300 space-y-1 mb-6">
          <li>Fill and submit the sell inquiry form</li>
          <li>Connect with a buyer</li>
          <li>Negotiate price based on device condition</li>
          <li>Complete your transaction</li>
        </ul>

        <form @submit.prevent="uploadFile" enctype="multipart/form-data" class="bg-gray-800 p-6 rounded-xl space-y-4">
          <div>
            <label class="block text-sm text-gray-300 mb-1">Device</label>
            <input type="text" v-model="form.device" placeholder="Electronic device"
                   class="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-emerald-500">
          </div>

          <div>
            <label class="block text-sm text-gray-300 mb-1">Problem</label>
            <input type="text" v-model="form.description" placeholder="Problem description"
                   class="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-emerald-500">
          </div>

          <div>
            <label class="block text-sm text-gray-300 mb-1">Location</label>
            <input type="text" v-model="form.location" placeholder="Enter your location"
                   class="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-emerald-500">
          </div>

          <div>
            <label class="block text-sm text-gray-300 mb-1">Contacts</label>
            <input type="number" v-model="form.contacts" placeholder="Enter phone number"
                   class="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:outline-none focus:border-emerald-500">
          </div>

          <div>
            <label class="block text-sm text-gray-300 mb-1">Attach device photo</label>
            <input type="file" @change="handleFile"
                   class="w-full p-2 bg-gray-700 border border-gray-600 rounded-md text-gray-200">
          </div>

          <button type="submit"
                  class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-md transition"
                  :disabled="uploading">
            {{ uploading ? 'Uploading...' : 'Submit' }}
          </button>
        </form>

        <p class="text-sm text-gray-400 text-center mt-3">
          * Price will be negotiated after checking the device condition.
        </p>
      </div>
    </section>
</template>

<script>
import axios from 'axios';

export default {
    data () {
        return {
            media: null,
            form: {
                device: '',
                description: '',
                location: '',
                contacts: '',
            },
            uploading: false
        };
    },
    methods: {
        handleFile(e) {
            this.media = e.target.files[0];
        },

        async uploadFile() {
            if (this.uploading) return;
            
            const formData = new FormData();

            for (const key in this.form) {
                if (this.form[key]) {
                    formData.append(key, this.form[key]);
                }
            }

            formData.append('media', this.media);

            try {
                this.uploading = true;

                const endpoint = 'http://localhost:3000/api/submit-form';
                await axios.post(endpoint, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });

                alert('successful');

                // Reset form
                this.form = {
                    device: '',
                    description:'',
                    location: '',
                    contacts: ''
                };
                this.media = null;
                this.uploading = false;
            } catch (error) {
                alert('Failed');
                this.uploading = false;
            }
        }
    }
}
</script>