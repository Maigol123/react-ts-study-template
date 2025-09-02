import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card">
      <h2>Página não encontrada</h2>
      <p>O caminho acessado não existe.</p>
      <Link to="/">Ir para Home</Link>
    </div>
  )
}
