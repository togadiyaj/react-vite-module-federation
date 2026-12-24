import Counter from './Counter'
import './index.css'

function App() {
  return (
    <main className="remote-preview">
      <p className="remote-eyebrow">REMOTE APP · React 19 · :5174</p>
      <h1>Remote component preview</h1>
      <p className="remote-description">
        This app also runs on its own. The host imports the counter below from
        <code>remote/Counter</code>.
      </p>
      <Counter />
    </main>
  )
}

export default App
