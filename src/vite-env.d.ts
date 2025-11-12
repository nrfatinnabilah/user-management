/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string; // your VITE_ env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
