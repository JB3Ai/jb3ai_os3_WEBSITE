/// <reference types="vite/client" />
import * as React from 'react';

declare module 'vite/client' {
  interface ImportMetaEnv {
    BUILD_COMMIT: string;
    BUILD_DATE: string;
  }
  interface ImportMeta {
    env: ImportMetaEnv;
  }
}

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'iconify-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { icon?: string; class?: string };
        }
    }
}
