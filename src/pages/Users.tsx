import { Link } from 'react-router-dom'
import { users } from '../data/users'

export default function Users() {
  return (
    <div>
      <h2>Usuários</h2>
      <div className="grid">
        {users.map(u => (
          <div className="card" key={u.id}>
            <img className="avatar" src={u.avatarUrl} alt={u.name} />
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <Link to={`/users/${u.id}`}>Ver detalhes</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
