import {defineAsyncComponent} from 'vue';

export default {
    components: {
        Modal: defineAsyncComponent(() => import('./modal.vue')),
    },
};
