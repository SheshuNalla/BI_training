
import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "./openapi/openapi.json",

  output: {
    path: "src/features/employees/types/generated",
  },

  plugins: ["@hey-api/typescript"],
});
