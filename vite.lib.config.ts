import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Generates .d.ts files for everything under src/components + the index entry.
    // Excludes the demo folder so demo code never ends up in the package types.
    dts({
      include: ['src/index.ts', 'src/components/**/*'],
      outDir: 'dist',
      tsconfigPath: './tsconfig.app.json',
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'ReactFormBuilder',
      // Vite will produce index.js (ESM) and index.cjs (CJS)
      fileName: 'index',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      // Packages the consumer must provide — never bundle these
      external: [
        'react',
        'react/jsx-runtime',
        'react-dom',
        'react-hook-form',
        '@hookform/resolvers',
        '@hookform/resolvers/zod',
        /^zod/,           // covers 'zod', 'zod/v4/core', etc.
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react-hook-form': 'ReactHookForm',
        },
        // Keep CSS in a single file so consumers do one import
        assetFileNames: 'style[extname]',
      },
    },
    // Don't empty dist before each lib build so the app build output is kept separate
    // if you ever want both. Set to true if you only ever use build:lib.
    emptyOutDir: true,
    sourcemap: true,
  },
})
