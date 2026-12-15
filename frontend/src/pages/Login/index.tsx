import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { DoorOpen, FlaskConical, LogIn, Map, QrCode, ShieldCheck, Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { Brand } from '../../components/Brand'
import { Button } from '../../components/Button'
import { ChoiceCards } from '../../components/ChoiceCards'
import { Input } from '../../components/Input'
import { Notice } from '../../components/Notice'
import { ThemeToggle } from '../../components/ThemeToggle'
import { useAuth } from '../../contexts/AuthContext'
import { errorMessage } from '../../hooks/useErrorMessage'
import { devCredentials, type LoginArea } from '../../utils/devCredentials'
import { Aside, Card, DevBanner, Footnote, Form, Lead, Pane, Screen } from './styles'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [area, setArea] = useState<LoginArea>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    document.title = 'Entrar · CondoRoute'
  }, [])

  // DESENVOLVIMENTO: ao escolher a área, preenche com as credenciais de teste.
  // `devCredentials` devolve null fora do `npm run dev`.
  const dev = devCredentials(area)
  useEffect(() => {
    const credentials = devCredentials(area)
    if (credentials) {
      setEmail(credentials.email)
      setPassword(credentials.password)
    }
  }, [area])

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
      <Aside>
        <div className="content">
          <Brand tone="light" />
        </div>
        <div className="content">
          <h2>Do portão até a porta, sem erro.</h2>
          <p className="lead">
            Cadastre condomínios, portarias e residências e entregue ao entregador um QR Code com
            o destino exato, os mapas e as referências.
          </p>
        </div>
        <ul className="content">
          <li>
            <span className="ic"><QrCode size={17} aria-hidden="true" /></span>
            QR Codes seguros, revogáveis a qualquer momento
          </li>
          <li>
            <span className="ic"><Map size={17} aria-hidden="true" /></span>
            Google Maps, Waze, Apple Mapas e mapa interno
          </li>
          <li>
            <span className="ic"><ShieldCheck size={17} aria-hidden="true" /></span>
            Acesso por perfil, isolado por condomínio
          </li>
        </ul>
        <svg className="trace" viewBox="0 0 440 300" fill="none" aria-hidden="true">
          <path d="M10 280 C 90 280, 90 190, 170 190 S 250 110, 330 110 S 400 60, 430 30" stroke="#8af5c9" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
          <circle cx="10" cy="280" r="7" fill="#8af5c9" />
          <circle cx="430" cy="30" r="11" fill="#0eac82" stroke="#8af5c9" strokeWidth="2.5" />
        </svg>
      </Aside>

      <Pane>
        <div className="theme">
          <ThemeToggle />
        </div>
        <Card>
          <div className="brand-mobile">
            <Brand />
          </div>
          <h1>Bem-vindo de volta</h1>
          <Lead>Escolha sua área e entre com os dados da sua conta.</Lead>
          <Form onSubmit={onSubmit}>
            {error && <Notice tone="danger">{error}</Notice>}
            <ChoiceCards
              legend="Área de acesso"
              name="area"
              value={area}
              onChange={(v) => setArea(v as LoginArea)}
              options={[
                { value: 'admin', title: 'Admin', description: 'Gestão do condomínio', icon: ShieldCheck },
                { value: 'porter', title: 'Porteiro', description: 'Portaria e QR Code', icon: DoorOpen },
              ]}
            />
            {dev && (
              <DevBanner role="note">
                <FlaskConical size={15} aria-hidden="true" />
                <span>Ambiente de desenvolvimento: credenciais de teste preenchidas automaticamente.</span>
              </DevBanner>
            )}
            <Input
              label="E-mail"
              type="email"
              name="email"
              required
              autoComplete="username"
              placeholder="Seu e-mail"
              leading={<Mail aria-hidden="true" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              autoComplete="current-password"
              placeholder="Sua senha"
              leading={<Lock aria-hidden="true" />}
              trailing={
                <Button
                  intent="ghost"
                  size="sm"
                  iconOnly
                  aria-pressed={showPassword}
                  icon={showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                </Button>
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" size="lg" fullWidth loading={busy} icon={<LogIn aria-hidden="true" />}>
              Entrar no painel
            </Button>
          </Form>
          <Footnote>
            A área escolhida deve corresponder ao perfil da sua conta. Primeiro acesso
            administrativo: configure ADMIN_EMAIL e ADMIN_PASSWORD no .env.
          </Footnote>
        </Card>
      </Pane>
    </Screen>
  )
}
