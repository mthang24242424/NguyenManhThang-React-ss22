import React from 'react';
import { Card, Button } from 'antd';

export default function Bai3() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center',padding: '20px', gap:"20px" }}>
      <Card
        hoverable
        style={{ width: 300 }}
        cover={<img alt="MacBook Air 2018" src="https://tse4.mm.bing.net/th/id/OIP.KI_ILz0Ra0QpOMXVpCyxXAHaE8?pid=Api&P=0&h=180" />}
      >
        <h3>MacBook Air 2018</h3>
        <p>The reason I am selling the machine is because it is too much power for what I need</p>
        <Button type="primary">Xem chi tiết</Button>
        <span style={{ marginLeft: '10px' }}>30.000.000 đ</span>
      </Card>
      <Card
        hoverable
        style={{ width: 300 }}
        cover={<img alt="MacBook Pro 2019" src="https://tse2.mm.bing.net/th/id/OIP.icY-RAV156VExsbuddmdVwHaFx?pid=Api&P=0&h=180" />}
      >
        <h3>MacBook Pro 2019</h3>
        <p>The reason I am selling the machine is because it is too much power for what I need</p>
        <Button type="primary">Xem chi tiết</Button>
        <span style={{ marginLeft: '10px' }}>30.000.000 đ</span>
      </Card>
    </div>
  );
}