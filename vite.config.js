export default {
    build: {
        rollupOptions: {
            external: ['three']
        }
    },
    optimizeDeps: {
        exclude: ['three']
    }
}