export type User = {
  id: number
  name: string
  email: string
  avatarUrl: string
}

export const users: User[] = [
  { id: 1, name: 'Ana Souza', email: 'ana@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Bruno Lima', email: 'bruno@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Carla Dias', email: 'carla@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Diego Alves', email: 'diego@example.com', avatarUrl: 'https://i.pravatar.cc/150?img=4' },
]
