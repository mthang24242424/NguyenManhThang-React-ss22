import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

export default function Bai7() {
  return (
    <div>
      <ToastContainer className="position-static">
      <Toast>
        <Toast.Header>
          <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
          <strong className="me-auto">Cảnh báo</strong>

        </Toast.Header>
        <Toast.Body>Lỗi kết nối máy chủ</Toast.Body>
      </Toast>

    </ToastContainer>
    </div>
  )
}
