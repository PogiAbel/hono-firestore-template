This is my web template for vite + hono + react + tailwindcss + shadcn/ui + firestore

1. Vite: 
choose current folder, ignore files, install
```sh
npm create vite@latest . -- --template react-ts
```

2. Hono
``` sh
npm install hono
```
3. Wrangler
in wrangler setup select vite
``` sh
npm install -D wrangler

npx wrangler setup
```

Then add this line to wrangler.jsonc
``` jsonc
  "main": "./src/index.ts",
```

3. Folder setup and default settings
```
/
├── src/
│   ├── client/
│   │   ├── main.tsx
│   │   ├── routes/
│   │   └── components/
│   │
│   └── server/
│       ├── index.ts
│       ├── routes/
│       └── middleware/
│
├── public/
├── vite.config.ts
├── wrangler.jsonc
├── package.json
└── tsconfig.json
```
Just move and create files

server/index.ts

``` ts
import { Hono } from "hono";

const app = new Hono();

app.get("/api/hello", (c) => {
  return c.json({
    message: "Hello from Hono",
  });
});

export default app;
```

Clear up default files if you want

5. tailwindcss
```
npm install tailwindcss @tailwindcss/vite
```
clear up index.css and add 
``` css
@import "tailwindcss";
```
6. Shadcn/ui
edit config files
tsconfig.json
``` json
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/client/*"]
    }
  }
``` 

tsoncfig.app.json
``` json
{
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/client/*"
      ]
    }
    // ...
  }
}
```
vite.config.ts
``` ts
import { defineConfig } from 'vite'
import path from "path"
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflare(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src/client"),
    },
  },
})
```

init shadcn

``` sh
npx shadcn@latest init 
```

7. React router
Its the data mode
``` sh
npm i react-router
```

src/client/main.tsx
``` tsx
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import './index.css'
import App from './App.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  }
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)

```

more info [react-router data](https://reactrouter.com/start/data/routing)

8. Firebase

``` sh
npm install firebase
```
create .dev.vars
``` ts 
APIKEY = "...";
AUTHDOMAIN = "...";
PROJECTID = "...";
STORAGEBUCKET = "...";
MESSAGINGSENDERID = "...";
APPID = "...";
```

i needed to add this to ./tsconfig.app.json to get Env in hono bindings
``` json
  "include": ["src",  "worker-configuration.d.ts"]
```

Change deploy to use this secret file in package.json
``` json
    "deploy": "npm run build && wrangler deploy --secrets-file .dev.vars"
```