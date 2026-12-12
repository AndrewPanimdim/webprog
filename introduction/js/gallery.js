
/* ========================================
   VUE PICTURE GALLERY
======================================== */

const { createApp } = Vue;

createApp({

    data() {
        return {
            selectedImage: null,

            images: [
                {
                    src: 'https://scontent.fmnl3-3.fna.fbcdn.net/v/t39.30808-6/938739159_2288657555868163_7305326185089521024_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHeepbjqPBJxC4F8h8UKkkqUbWpE3qXU6tRtakTepdTq9HCKECTSeBZGnzEtrfV9VfAuDZLuGnr8xeXgXwVfwGu&_nc_ohc=TJyFxUyZgZMQ7kNvwH07yeB&_nc_oc=Adp7Kczui4UjHa6sM6xjRpAtRV1EdAxlgntOOaDS92IN03J06AGojqUQbKyR11GDqms&_nc_zt=23&_nc_ht=scontent.fmnl3-3.fna&_nc_gid=49u4_y5KjtnE_U-7LUWYtg&_nc_ss=7b3a8&oh=00_AQWwTTBkLvP2ENP_y_WGkuOYLsWU6pCRnHn-jnnrGfw6xg&oe=6B230EB7',
                    title: ''
                },
                {
                    src: 'https://github.com/AndrewPanimdim/webprog/blob/feature/4_JEQ_customize_my_website/public/bhs.jpg?raw=true',
                    title: ''
                },
                {
                    src: '../public/mrt.png',
                    title: ''
                },
                {
                    src: '../../public/smok.jpg',
                    title: ''
                },
                {
                    src: '../../public/graduate.jpg',
                    title: ''
                },
                {
                    src: '../../public/presentation.jpg',
                    title: ''
                }
            ]
        };
    },

    methods: {
        openImage(image) {
            this.selectedImage = image;
        },

        closeImage() {
            this.selectedImage = null;
        }
    },

    template: `
        <div class="gallery-grid">

            <div
                v-for="(image, index) in images"
                :key="image.title"
                class="gallery-card"
                @click="openImage(image)"
                tabindex="0"
                role="button"
                :aria-label="'View ' + image.title"
                @keydown.enter="openImage(image)"
            >

                <img
                    :src="image.src"
                    :alt="image.title"
                    loading="lazy"
                >

                <div class="gallery-caption">
                    {{ image.title }}
                </div>

            </div>

        </div>

        <div
            v-if="selectedImage"
            class="gallery-modal"
            @click.self="closeImage"
            @keydown.esc="closeImage"
        >

            <button
                class="modal-close"
                @click="closeImage"
                aria-label="Close image"
            >
                &times;
            </button>

            <img
                :src="selectedImage.src"
                :alt="selectedImage.title"
            >

        </div>
    `

}).mount('#gallery-app');
