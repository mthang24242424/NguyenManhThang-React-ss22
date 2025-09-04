
import Form from 'react-bootstrap/Form'

export default function Bai2() {
  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>

      <Form.Control size="lg" placeholder="Input cỡ lớn" className="mb-3" />

      <Form.Control size="md" placeholder="Input cỡ trung bình" className="mb-3" />

      <Form.Control size="sm" placeholder="Input cỡ bé" />
    </div>
  )
}
