import { Form } from 'react-bootstrap'

// campo de formulario reutilizable: label + lo que le pase dentro + una ayuda opcional + el error en rojo
// controlId conecta el label con el input (htmlFor)
export default function CampoFormulario({ id, label, ayuda, error, children }) {
  return (
    <Form.Group className="mb-3" controlId={id}>
      <Form.Label>{label}</Form.Label>
      {children}
      {ayuda && <Form.Text className="text-secondary d-block">{ayuda}</Form.Text>}
      {error && <div className="text-danger small mt-1">{error}</div>}
    </Form.Group>
  )
}
