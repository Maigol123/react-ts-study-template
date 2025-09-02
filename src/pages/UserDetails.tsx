import { useParams, useNavigate } from 'react-router-dom'
import { users } from '../data/users'

export default function UserDetails() {
  const params = useParams()
  const navigate = useNavigate()
  const id = Number(params.id)
  const user = users.find(u => u.id === id)

  if (!user) {
    return (
      <div className="card">
        <p>Usuário não encontrado.</p>
        <button onClick={() => navigate('/users')}>Voltar</button>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Detalhes de {user.name}</h2>
      <img className="avatar" src={user.avatarUrl} alt={user.name} />
      <p><strong>Email:</strong> {user.email}</p>
      <button onClick={() => navigate(-1)}>Voltar</button>
    </div>
  )
}
