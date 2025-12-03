export default defineConfig({
  plugins: [react()],
  base: '/app/',      // <-- for subfolder deployment
  server: { port: 5173 }
});
