import tailwind from "@tailwindcss/vite";
export default {
  plugins: [tailwind()],
  server: {
    fs: {
      deny: [
        "**/.env*",
        "**/*.pem",
        "**/*.crt",
        "**/.git/**",
        "**/private/**",
        "**/*.sql",
        "**/propostas.json",
        "**/pesquisa.json",
        "**/era-ouro.json",
      ],
    },
  },
};
