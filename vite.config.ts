import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    dts({ 
      insertTypesEntry: true,
      outDir: 'dist/types',
      include: ['src'],
      exclude: ['src/**/*.stories.tsx', 'src/**/*.test.tsx']
    })
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'pretty-voting',
      fileName: (format) => `index.${format}.js`,
      formats: ['es']
    },
    emptyOutDir: true,
    rollupOptions: {
      external: ['react', 'react-dom', 'recharts', 'axios'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          recharts: 'Recharts',
          axios: 'axios'
        }
      }
    }
  }
});