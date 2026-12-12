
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
                    title: 'Basketball'
                },
                {
                    src: 'https://github.com/AndrewPanimdim/webprog/blob/feature/4_JEQ_customize_my_website/public/bhs.jpg?raw=true',
                    title: 'High School'
                },
                {
                    src: 'https://github.com/AndrewPanimdim/andrewpanimdim/blob/main/public/fts.jpg?raw=true',
                    title: 'Gala'
                },
                {
                    src: 'https://scontent.fmnl3-2.fna.fbcdn.net/v/t39.30808-6/881774209_2253255299408389_2374690835907429995_n.avif?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHJtJyCEF2VvzPMSYa0AU2nEv37FFwMRfYS_fsUXAxF9ioDwjcZcv-waflKf18vdGb5ydA589K8oCtE1ED7gu-o&_nc_ohc=jnQsQCKk-kYQ7kNvwG7qKua&_nc_oc=AdoD7seEKgBeRKXxoydqluBs9zBBPp6Cf9Y5dsP6Ftt-XnTZkjLLo_CbdjNy9SkZxps&_nc_zt=23&_nc_ht=scontent.fmnl3-2.fna&_nc_gid=lcQd8I3wLJQ1-PgjtNrsCQ&_nc_ss=7b3a8&oh=00_AQW0Rhkv5FEb9IR80raOc4JLFXv8ZEbd5zUpG6pTKx-cLg&oe=6B231505',
                    title: 'Tambay'
                },
                {
                    src: 'https://scontent.fmnl33-6.fna.fbcdn.net/v/t39.30808-6/895916958_2258966542170598_6146684502282597104_n.avif?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFO9NiKgGJHeuY7qGGD7rr2XdGXT2Rsn9Nd0ZdPZGyf04PXwULw2RW2WTF93SgdM22XmDO0xIdJXzZLyzqM2PSM&_nc_ohc=vNWAo1yhNjkQ7kNvwGXkX6l&_nc_oc=Adr8Zf2Vg9qnpihlnIhgzZjg5OURHIWGp7g775GJs9QYwMNRmvQXsCDCKjWwxVQqdgU&_nc_zt=23&_nc_ht=scontent.fmnl33-6.fna&_nc_gid=80DsbeHwB5UDgQ_A2s8YQg&_nc_ss=7b3a8&oh=00_AQVrCM1yAYv0pTPg5OEHGTfjo_5CmY8Rsz2UExmgWbXrjQ&oe=6B22EC95',
                    title: 'Food trip'
                },
                {
                    src: 'https://scontent.fmnl33-1.fna.fbcdn.net/v/t39.30808-6/901232675_2262089071858345_8466044232681725681_n.avif?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeHaMLoVZBerjObdodT4J8yzAwslvdFn_ZoDCyW90Wf9mlvJ2X2rSF5_LPToVJK8JEq1ytRwcG-lGVFdiV-e3eZq&_nc_ohc=1GzERCH6AAgQ7kNvwGjpC1m&_nc_oc=AdqTvZxbTQMtljPKxsTzcDTSdMmQnspG0LwktsYwIW6hXQfeGOsm6ovzzK0h_wyWdA8&_nc_zt=23&_nc_ht=scontent.fmnl33-1.fna&_nc_gid=mICHfy-_xckA1tQ1hvDE8w&_nc_ss=7b3a8&oh=00_AQX-2sx_HuIsw2rqpyqmxQhhWA6s3iK6P9QGQqILXln5rg&oe=6B23098F',
                    title: 'Graduation'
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
