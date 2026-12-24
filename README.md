# React + Vite Module Federation

A small Module Federation starter with two independent React + Vite apps:

- **Host** (`apps/host`, port 5173) dynamically imports a component from the remote.
- **Remote** (`apps/remote`, port 5174) exposes its counter as `./Counter` through `remoteEntry.js`.

The host uses React 18 and the remote uses React 19. A React bridge crosses the framework boundary without sharing React runtime dependencies.

## Run locally

Requires Node.js 20.19+ and npm.

```sh
npm install
```

Start the remote and host in separate terminals:

```sh
npm run dev:remote
npm run dev:host
```

Open <http://localhost:5173>. The remote must be running for the host to load its counter.

## Run in GitHub Codespaces

The apps use ports 5173 (host) and 5174 (remote). In two Codespaces terminals, start them with:

```sh
npm run dev:remote -- --host 0.0.0.0
```

```sh
npm run dev:host -- --host 0.0.0.0
```

In the **Ports** tab, change port 5174's visibility to **Public** so the browser can load the remote entry cross-origin, then use **Open in Browser** for port 5173. If port 5174 is Private, Codespaces' authentication proxy can prevent the browser from receiving the remote's CORS headers. The host discovers the remote URL from Codespaces' `CODESPACE_NAME`, so a newly created Codespace uses its own forwarded URL rather than a hardcoded hostname. The remote uses the same generated hostname for its asset origin and allows CORS from the local host and the Codespaces-forwarded host on port 5173.

Public ports are accessible to anyone with the URL. Keep port 5174 Private when you are not using the demo.

If you need to use a different remote URL, set the overrides before starting the relevant app:

```sh
VITE_REMOTE_ENTRY="https://${CODESPACE_NAME}-5174.app.github.dev/remoteEntry.js" npm run dev:host -- --host 0.0.0.0
VITE_REMOTE_ORIGIN="https://${CODESPACE_NAME}-5174.app.github.dev" npm run dev:remote -- --host 0.0.0.0
```

These commands use the current Codespace name. Restart the apps after changing an override.
If you change the Vite server ports in `vite.config.ts`, also update the port numbers used to construct these URLs and the remote's allowed host origin.

To build both apps:

```sh
npm run build
```

## Run on Android with Capacitor

The Android package wraps both apps. The React 18 host and React 19 remote production assets are copied into the same Capacitor web bundle. The device loads `http://localhost/remote/remoteEntry.js`; it does not need a Vite remote server.

Sync both production bundles into the Android project:

```sh
npm run android:sync
```

Open the Android project:

```sh
npm run android:open
```

The Android entry and remote assets are packaged at build time. Re-run `npm run android:sync` after changing either app.

## How it works

The remote's `vite.config.ts` exposes `./src/Counter.tsx` as `./Counter`. The host config registers that ESM remote, and `src/remotes.d.ts` types the federated import used by `React.lazy`.

Outside Codespaces, the host loads `http://localhost:5174/remoteEntry.js` by default. Set `VITE_REMOTE_ENTRY` before starting or building the host to use a different entry URL, or `VITE_REMOTE_ORIGIN` to change the remote's asset origin.

See the [Module Federation getting started guide](https://module-federation.io/guide/start/index.html) and the [Vite integration guide](https://module-federation.io/integrations/build-tool/vite).
