import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router'
import Login from './Login.jsx'
import { AuthContext } from '../auth/contexto.js'
import { USUARIOS } from '../pruebas/datos.js'

function renderizar(entrada = '/login') {
  const auth = { usuario: null, verificando: false, iniciarSesion: vi.fn(), cerrarSesion: vi.fn(), puede: () => false }
  render(
    <AuthContext.Provider value={auth}>
      <MemoryRouter initialEntries={[entrada]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<p>inicio</p>} />
          <Route path="/admin" element={<p>panel</p>} />
          <Route path="/checkout" element={<p>checkout</p>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>,
  )
  return auth
}

async function escribirCredenciales(usuario, correo, clave) {
  await usuario.type(screen.getByLabelText('Correo electrónico'), correo)
  await usuario.type(screen.getByLabelText('Contraseña'), clave)
  await usuario.click(screen.getByRole('button', { name: 'Entrar' }))
}

describe('Login', () => {
  it('al principio no muestra ningún error', () => {
    renderizar()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('muestra el logo y el nombre de la tienda', () => {
    renderizar()
    expect(screen.getByText('Tienda online para gamers')).toBeInTheDocument()
    expect(screen.getByText('UP').closest('p')).toHaveClass('logo')
  })

  it('si se envía vacío marca los dos campos y no llama a la API', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar()

    await usuario.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(screen.getByText('El correo es requerido.')).toBeInTheDocument()
    expect(screen.getByText('La contraseña es requerida.')).toBeInTheDocument()
    expect(screen.getByLabelText('Correo electrónico')).toHaveClass('is-invalid')
    expect(auth.iniciarSesion).not.toHaveBeenCalled()
  })

  it('rechaza un correo de otro dominio y una contraseña muy larga', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar()

    await escribirCredenciales(usuario, 'ana@hotmail.com', '12345678901')

    expect(screen.getByText(/Usa un correo @duoc.cl/)).toBeInTheDocument()
    expect(screen.getByText('La contraseña debe tener entre 4 y 10 caracteres.')).toBeInTheDocument()
    expect(auth.iniciarSesion).not.toHaveBeenCalled()
  })

  it('el error del correo aparece al salir del campo', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(screen.getByLabelText('Correo electrónico'), 'ana@yahoo.com')
    await usuario.tab()

    expect(screen.getByLabelText('Correo electrónico')).toHaveClass('is-invalid')
    expect(screen.getByLabelText('Contraseña')).not.toHaveClass('is-invalid')
  })

  it('muestra el mensaje del backend con credenciales incorrectas', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar()
    auth.iniciarSesion.mockRejectedValue({
      response: { status: 401, data: { mensaje: 'Correo o contraseña incorrectos.' } },
    })

    await escribirCredenciales(usuario, 'ana@duoc.cl', 'mala')

    expect(await screen.findByRole('alert')).toHaveTextContent('Correo o contraseña incorrectos.')
  })

  it('un cliente entra y vuelve al inicio', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar()
    auth.iniciarSesion.mockResolvedValue(USUARIOS.cliente)

    await escribirCredenciales(usuario, 'cliente@gmail.com', 'Clien123!')

    expect(auth.iniciarSesion).toHaveBeenCalledWith('cliente@gmail.com', 'Clien123!')
    expect(await screen.findByText('inicio')).toBeInTheDocument()
  })

  it('admin y vendedor van directo al panel', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar()
    auth.iniciarSesion.mockResolvedValue(USUARIOS.vendedor)

    await escribirCredenciales(usuario, 'vendedor@duoc.cl', 'Vende123!')

    expect(await screen.findByText('panel')).toBeInTheDocument()
  })

  it('si venía de una ruta protegida vuelve a ella', async () => {
    const usuario = userEvent.setup()
    const auth = renderizar({ pathname: '/login', state: { desde: '/checkout' } })
    auth.iniciarSesion.mockResolvedValue(USUARIOS.cliente)

    expect(screen.getByRole('alert')).toHaveTextContent('Inicia sesión para continuar.')
    await escribirCredenciales(usuario, 'cliente@gmail.com', 'Clien123!')

    expect(await screen.findByText('checkout')).toBeInTheDocument()
  })
})
