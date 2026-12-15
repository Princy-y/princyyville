import tailwind from '@tailwindcss/vite'
export default {
  plugins: [tailwind()],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/ABOUT_PRINCY.md', '**/Princy_s_Resume-1.pdf']
    }
  }
}
