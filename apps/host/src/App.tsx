import { lazy, Suspense, useEffect, useRef } from 'react'
import './App.css'

const RemoteCounter = lazy(async () => {
  const module = await import('remote/Counter')
  const createProvider = module.default

  function BridgedCounter() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      const provider = createProvider()
      void provider.render({
        moduleName: 'remote/Counter',
        dom: container,
        initialCount: 4,
      })

      return () => {
        provider.destroy({
          moduleName: 'remote/Counter',
          dom: container,
        })
      }
    }, [])

    return <div ref={containerRef} />
  }

  return { default: BridgedCounter }
})

function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="/">
          <span className="wordmark-mark">MF</span>
          <span>Microfrontends</span>
        </a>
        <span className="app-badge">
          <span className="status-dot" />
          HOST · React 18 · :5173
        </span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR FIRST FEDERATED APP</p>
        <h1>
          One experience.
          <br />
          <span>Two independent apps.</span>
        </h1>
        <p className="intro-copy">
          This page is the host. The interactive counter below is loaded at
          runtime from a separately served Vite remote.
        </p>
      </section>

      <section className="demo-panel" aria-labelledby="remote-heading">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">FEDERATED MODULE</p>
            <h2 id="remote-heading">Remote component</h2>
          </div>
          <span className="app-badge remote-badge">
            <span className="status-dot" />
            REMOTE · React 19 · :5174
          </span>
        </div>
        <Suspense
          fallback={
            <p className="loading" role="status">
              Loading the remote component…
            </p>
          }
        >
          <RemoteCounter />
        </Suspense>
      </section>

      <footer>
        <span>React + Vite + Module Federation</span>
        <span>Host consumes <code>remote/Counter</code></span>
      </footer>
    </main>
  )
}

export default App
