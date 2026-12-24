# React + Vite Module Federation

A small Module Federation starter with two independent React + Vite apps:

- **Host** (`apps/host`, port 5173) dynamically imports a component from the remote.
- **Remote** (`apps/remote`, port 5174) exposes its counter as `./Counter` through `remoteEntry.js`.

Both apps share `react` and `react-dom` so the remote component uses the host's React runtime.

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

To build both apps:

```sh
npm run build
```

## How it works

The remote's `vite.config.ts` exposes `./src/Counter.tsx` as `./Counter`. The host config registers that ESM remote, and `src/remotes.d.ts` types the federated import used by `React.lazy`.

By default, the host loads `http://localhost:5174/remoteEntry.js`. Set `VITE_REMOTE_ENTRY` before starting or building the host to use a different entry URL. When using a forwarded remote port (for example in Codespaces), set it to that port's browser-accessible `remoteEntry.js` URL. Set `VITE_REMOTE_ORIGIN` for the remote dev server if its assets also need a public forwarded origin.

See the [Module Federation getting started guide](https://module-federation.io/guide/start/index.html) and the [Vite integration guide](https://module-federation.io/integrations/build-tool/vite).
