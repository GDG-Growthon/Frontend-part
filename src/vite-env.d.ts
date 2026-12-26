/// <reference types="vite/client" />

// .env 에 있는 값의 타입 (없을 수도 있어서 undefined 포함)
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
}
