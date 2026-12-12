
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
                    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900',
                    title: 'Nature & Exploration'
                },
                {
                    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900',
                    title: 'Development'
                },
                {
                    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900',
                    title: 'Technology'
                },
                {
                    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
                    title: 'Travel'
                },
                {
                    src: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900',
                    title: 'Night Skies'
                },
                {
                    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900',
                    title: 'Workspace'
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
