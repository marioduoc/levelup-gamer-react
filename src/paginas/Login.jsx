import { useState } from 'react'
import { Container, Form, Button, Alert } from 'react-bootstrap'
import { Link, useLocation, useNavigate } from 'react-router'
import CampoFormulario from '../componentes/CampoFormulario.jsx'
import { useAuth } from '../auth/contexto.js'
import { puede } from '../auth/permisos.js'
import { mensajeError } from '../api/cliente.js'
import { validarLogin } from '../utils/validaciones.js'

export default function Login() {
  const navegar = useNavigate()
  const ubicacion = useLocation()
  const { iniciarSesion } = useAuth()
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)

  // al salir de un campo se revisa solo ese campo
  function revisarCampo(e) {
    const { name } = e.target
    if (!name) return
    const encontrados = validarLogin({ correo, password })
    setErrores((anterior) => ({ ...anterior, [name]: encontrados[name] }))
  }

  async function enviar(e) {
    e.preventDefault()
    const encontrados = validarLogin({ correo, password })
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    try {
      const usuario = await iniciarSesion(correo.trim(), password)
      setError('')
      // vuelve a la página que pidió login; si no, admin y vendedor van al panel
      const destino = ubicacion.state?.desde ?? (puede(usuario, 'verPanel') ? '/admin' : '/')
      navegar(destino, { replace: true })
    } catch (err) {
      setError(mensajeError(err, 'No se pudo iniciar sesión.'))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Container className="py-4" style={{ maxWidth: 480 }}>
      <div className="text-center mb-3">
        <p className="logo fs-2 mb-0">LEVEL<span>UP</span> GAMER</p>
        <p className="text-secondary small">Tienda online para gamers</p>
      </div>
      <h1 className="section-title">Iniciar sesión</h1>

      {ubicacion.state?.desde && !error && (
        <Alert variant="info">Inicia sesión para continuar.</Alert>
      )}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form noValidate onSubmit={enviar} onBlur={revisarCampo}>
        <CampoFormulario id="correo" label="Correo electrónico" ayuda="Correos @duoc.cl, @profesor.duoc.cl o @gmail.com." error={errores.correo}>
          <Form.Control type="email" name="correo" autoComplete="email" maxLength={100} placeholder="nombre@duoc.cl" value={correo} onChange={(e) => setCorreo(e.target.value)} isInvalid={!!errores.correo} />
        </CampoFormulario>
        <CampoFormulario id="password" label="Contraseña" ayuda="Entre 4 y 10 caracteres." error={errores.password}>
          <Form.Control type="password" name="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} isInvalid={!!errores.password} />
        </CampoFormulario>
        <Button type="submit" variant="primary" className="w-100" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </Button>
      </Form>

      <p className="text-secondary mt-3 mb-0">
        ¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link>
      </p>
    </Container>
  )
}
