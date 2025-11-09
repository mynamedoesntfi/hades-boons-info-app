import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

const moduleFederationConfig = federation({
  name: 'boon_info',
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/RemoteApp.tsx',
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: '^19.1.1',
    },
    'react-dom': {
      singleton: true,
      requiredVersion: '^19.1.1',
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), moduleFederationConfig],
  server: {
    port: 5174,
  },
})
