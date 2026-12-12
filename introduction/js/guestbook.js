
/* ========================================
   VUE GUESTBOOK
======================================== */

Vue.createApp({

    data() {
        return {
            name: '',
            message: '',

            entries: JSON.parse(
                localStorage.getItem('andrew-guestbook') || '[]'
            )
        };
    },

    methods: {

        submitMessage() {

            if (!this.name.trim() || !this.message.trim()) {
                return;
            }

            const entry = {
                id: Date.now(),
                name: this.name.trim(),
                message: this.message.trim(),
                date: new Date().toLocaleDateString()
            };

            this.entries.unshift(entry);

            localStorage.setItem(
                'andrew-guestbook',
                JSON.stringify(this.entries)
            );

            this.name = '';
            this.message = '';

        }

    },

    template: `
        <div class="guestbook">

            <form
                class="guestbook-form"
                @submit.prevent="submitMessage"
            >

                <input
                    v-model="name"
                    type="text"
                    placeholder="Your name"
                    maxlength="60"
                    required
                >

                <textarea
                    v-model="message"
                    placeholder="Write your message..."
                    maxlength="500"
                    required
                ></textarea>

                <button
                    type="submit"
                    class="primary-button"
                >
                    SUBMIT MESSAGE ↗
                </button>

            </form>


            <div class="guestbook-entries">

                <h3>Messages ({{ entries.length }})</h3>

                <p
                    v-if="entries.length === 0"
                    class="empty-state"
                >
                    No messages yet. Be the first to leave one.
                </p>

                <article
                    v-for="entry in entries"
                    :key="entry.id"
                    class="guestbook-entry"
                >

                    <h4>{{ entry.name }}</h4>

                    <p>{{ entry.message }}</p>

                    <small>{{ entry.date }}</small>

                </article>

            </div>

        </div>
    `

}).mount('#guestbook-app');
