// types for our own VITE_ settings: no imports in this file
interface ViteTypeOptions {
  strictImportMetaEnv: unknown;   // a misspelt name is an error
}

interface ImportMetaEnv {
  readonly VITE_DEMO_API?: string;   // 'true' turns the demo API on
}
