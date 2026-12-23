import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    // Relative URLs let the build run from any subfolder.
    base: "./",
    plugins: [react()],
});
