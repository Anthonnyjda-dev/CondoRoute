import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brand } from '../../components/Brand'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { ThemeToggle } from '../../components/ThemeToggle'
import { useAuth } from '../../contexts/AuthContext'
import { errorMessage } from '../../hooks/useErrorMessage'
import { Areas, Card, Eyebrow, Footnote, Form, Lead, Screen, Top } from './styles'

type Area = 'admin' | 'porter'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [area, setArea] = useState<Area>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Entrar · CondoRoute'
  }, [])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = await login(email, password, area)
      navigate(user.role === 'porter' ? '/portaria' : '/dashboard', { replace: true })
    } catch (e) {
      setError(errorMessage(e))
      setBusy(false)
    }
  }

  return (
    <Screen>
      <Card>
        <Top>
          <Brand />
          <ThemeToggle />
        </Top>
        <Eyebrow>ACESSO RESTRITO</Eyebrow>
        <h1>Bem-vindo de volta</h1>
        <Lead>Escolha sua área e entre com os dados da sua conta.</Lead>
        <Form onSubmit={onSubmit} noValidate={false}>
          {error && <Notice tone="danger">{error}</Notice>}
          <Areas>
            <legend>Área de acesso</legend>
            <label>
              <input
                type="radio"
                name="area"
                value="admin"
                checked={area === 'admin'}
                onChange={() => setArea('admin')}
              />
              <span>
                Admin<small>Gestão do condomínio</small>
              </span>
            </label>
            <label>
              <input
                type="radio"
                name="area"
                value="porter"
                checked={area === 'porter'}
                onChange={() => setArea('porter')}
              />
              <span>
                Porteiro<small>Portaria e QR Code</small>
              </span>
            </label>
          </Areas>
          <Input
            label="E-mail"
            type="email"
            name="email"
            required
            autoComplete="username"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Senha"
            type="password"
            name="password"
            required
            autoComplete="current-password"
            placeholder="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" fullWidth loading={busy}>
            Entrar no painel
          </Button>
        </Form>
        <Footnote>
          A área escolhida deve corresponder ao perfil da sua conta. Primeiro acesso
          administrativo: configure ADMIN_EMAIL e ADMIN_PASSWORD no .env.
        </Footnote>
      </Card>
    </Screen>
  )
}
