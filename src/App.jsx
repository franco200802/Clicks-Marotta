import JuegoContadorClaude from './components/claude/JuegoContador'
import JuegoContadorGPT from './components/chat gpt/JuegoContador'

function App() {
  const port = window.location.port
  return port === '5174'
    ? <JuegoContadorGPT />
    : <JuegoContadorClaude />
}

export default App
