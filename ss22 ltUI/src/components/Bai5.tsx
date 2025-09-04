
import { Alert } from 'antd';

export default function Bai5() {
  return (
    <div style={{ padding: '20px' }}>
      <Alert
        message="Thêm tài khoản thành công."
        type="success"
        closable
        style={{ marginBottom: '10px', backgroundColor: '#e6ffe6', borderRadius: '5px' }}
      />
      <Alert
        message="Thêm mới tài khoản thất bại."
        type="error"
        closable
        style={{ marginBottom: '10px', backgroundColor: '#ffe6e6', borderRadius: '5px' }}
      />
      <Alert
        message="Tên không được để trống."
        type="warning"
        closable
        style={{ backgroundColor: '#fffbe6', borderRadius: '5px' }}
      />
    </div>
  );
}