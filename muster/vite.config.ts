import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    // Set MUSTER_BASE to host the site in a subfolder, for example "/muster/".
    base: process.env.MUSTER_BASE ?? "/",
    plugins: [react()],
});
