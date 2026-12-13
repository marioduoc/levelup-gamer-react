import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import Registro from './Registro.jsx'
import { registrar } from '../api/authApi.js'

vi.mock('../api/authApi.js')

beforeEach(() => vi.clearAllMocks())

function renderizar() {
  render(
    <MemoryRouter>
      <Registro />
    </MemoryRouter>,
  )
}

async function completarFormularioValido(usuario) {
  await usuario.type(screen.getByLabelText(/RUN/), '123456785')
  await usuario.type(screen.getByLabelText('Nombre'), 'Ana')
  await usuario.type(screen.getByLabelText('Apellidos'), 'Pérez')
  await usuario.type(screen.getByLabelText('Correo electrónico'), 'ana@duoc.cl')
  await usuario.type(screen.getByLabelText(/Contraseña/), '1234')
  await usuario.type(screen.getByLabelText('Fecha de nacimiento'), '1990-05-10')
  await usuario.selectOptions(screen.getByLabelText('Región'), 'Maule')
  await usuario.selectOptions(screen.getByLabelText('Comuna'), 'Talca')
  await usuario.type(screen.getByLabelText('Dirección'), 'Calle 123')
}

describe('Registro', () => {
  it('el selector de comuna está deshabilitado hasta elegir una región', async () => {
    const usuario = userEvent.setup()
    renderizar()

    expect(screen.getByLabelText('Comuna')).toBeDisabled()
    await usuario.selectOptions(screen.getByLabelText('Región'), 'Maule')
    expect(screen.getByLabelText('Comuna')).toBeEnabled()
  })

  it('al enviar vacío valida en el navegador y no llama a la API', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(screen.getByRole('button', { name: 'Registrarme' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Revisa los campos marcados en rojo.')
    expect(screen.getByText(/RUN inválido/)).toBeInTheDocument()
    expect(registrar).not.toHaveBeenCalled()
  })

  it('con datos válidos envía el registro a la API sin el código de referido', async () => {
    registrar.mockResolvedValue({ id: 9, rol: 'CLIENTE' })
    const usuario = userEvent.setup()
    renderizar()

    await completarFormularioValido(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Registrarme' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('¡Cuenta creada con éxito!')
    const enviado = registrar.mock.calls[0][0]
    expect(enviado.correo).toBe('ana@duoc.cl')
    expect(enviado).not.toHaveProperty('codigoReferido')
  })

  it('muestra el mensaje del backend si el correo ya existe', async () => {
    registrar.mockImplementation(() => Promise.reject({
      response: { status: 409, data: { mensaje: 'Ya existe un usuario registrado con ese correo.' } },
    }))
    const usuario = userEvent.setup()
    renderizar()

    await completarFormularioValido(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Registrarme' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe un usuario registrado con ese correo.')
  })

  it('marca los campos que el backend rechaza', async () => {
    registrar.mockImplementation(() => Promise.reject({
      response: { status: 400, data: { mensaje: 'Hay datos inválidos en la solicitud.', campos: { direccion: 'Dirección rechazada.' } } },
    }))
    const usuario = userEvent.setup()
    renderizar()

    await completarFormularioValido(usuario)
    await usuario.click(screen.getByRole('button', { name: 'Registrarme' }))

    expect(await screen.findByText('Dirección rechazada.')).toBeInTheDocument()
  })
})

// pruebas del DOM: clases, atributos y elementos que aparecen o desaparecen
describe('Registro (manipulación del DOM)', () => {
  it('cada label está asociado a su input y los campos tienen autocomplete', () => {
    renderizar()
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('autocomplete', 'email')
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('autocomplete', 'given-name')
    expect(screen.getByLabelText(/Contraseña/)).toHaveAttribute('autocomplete', 'new-password')
    expect(screen.getByLabelText('Dirección')).toHaveAttribute('autocomplete', 'street-address')
  })

  it('muestra la sugerencia del descuento Duoc bajo el correo', () => {
    renderizar()
    expect(screen.getByText(/20% de descuento/)).toBeInTheDocument()
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('placeholder', 'nombre@duoc.cl')
  })

  it('al salir de un campo mal escrito se marca en rojo y al corregirlo se quita', async () => {
    const usuario = userEvent.setup()
    renderizar()
    const correo = screen.getByLabelText('Correo electrónico')

    await usuario.type(correo, 'ana@hotmail.com')
    await usuario.tab()
    expect(correo).toHaveClass('is-invalid')
    expect(screen.getByText('Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.')).toBeInTheDocument()

    await usuario.clear(correo)
    await usuario.type(correo, 'ana@duoc.cl')
    await usuario.tab()
    expect(correo).not.toHaveClass('is-invalid')
    expect(screen.queryByText('Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.')).not.toBeInTheDocument()
  })

  it('al salir de un campo solo se marca ese campo y no los demás', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(screen.getByLabelText('Nombre'))
    await usuario.tab()
    expect(screen.getByLabelText('Nombre')).toHaveClass('is-invalid')
    expect(screen.getByLabelText('Apellidos')).not.toHaveClass('is-invalid')
  })

  it('al cambiar la región se vacía la comuna y se cargan otras opciones', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.selectOptions(screen.getByLabelText('Región'), 'Maule')
    await usuario.selectOptions(screen.getByLabelText('Comuna'), 'Talca')
    expect(screen.getByLabelText('Comuna')).toHaveValue('Talca')

    await usuario.selectOptions(screen.getByLabelText('Región'), 'Región Metropolitana de Santiago')
    expect(screen.getByLabelText('Comuna')).toHaveValue('')
    expect(screen.queryByRole('option', { name: 'Talca' })).not.toBeInTheDocument()
  })
})
