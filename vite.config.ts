import {defineConfig} from 'vite'
import path from "path"
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tanstackRouter from "@tanstack/router-plugin/vite";
import { agentResourcesPlugin } from './vite.agent-resources'

// https://vite.dev/config/
export default defineConfig({
    plugins: [agentResourcesPlugin(), tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
    }), react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
            "@assets": path.resolve(import.meta.dirname, "./src/assets"),
        },
    },
    server: {
        host: '0.0.0.0',
        port: 3000,
        allowedHosts: true,
    },
})
