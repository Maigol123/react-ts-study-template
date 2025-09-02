import logo from '../assets/logo.svg'

type Props = { title: string }

export default function Header({ title }: Props) {
  return (
    <header style={{display:'flex', gap:12, alignItems:'center', marginBottom: 12}}>
      <img src={logo} alt="Logo" className="logo" />
      <h1 style={{margin:0, fontSize: '1.25rem'}}>{title}</h1>
    </header>
  )
}
