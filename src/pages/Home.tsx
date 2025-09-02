import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [count, setCount] = useState<number>(0)
  const navigate = useNavigate()

  useEffect(() => {
    document.title = `Cliques: ${count}`
    return () => { /* cleanup opcional */ }
  }, [count])

  return (
    <div className="card">
      <h2>Home</h2>
      <p>Exemplo de <strong>useState</strong> e <strong>useEffect</strong>.</p>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button style={{marginLeft:8}} onClick={() => navigate('/users')}>Ver usuários</button>
    </div>
  )
}
