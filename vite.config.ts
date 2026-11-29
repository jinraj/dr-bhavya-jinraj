import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const { BASE_PATH = "/" } = loadEnv(mode, ".", "");

  return {
    base: BASE_PATH.endsWith("/") ? BASE_PATH : `${BASE_PATH}/`,
    plugins: [react()],
  };
});
