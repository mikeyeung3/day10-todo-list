import { Card, Col, Row, Space, Typography, Avatar } from 'antd';
import { SmileOutlined, GithubOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text, Link } = Typography;

export function AboutUs() {
  return (
    <div style={{ padding: 24, maxWidth: 720, margin: '0 auto' }}>
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Typography>
          <Title level={2} style={{ marginBottom: 0 }}>About Us</Title>
          <Text type="secondary">Simple. Fast. Delightful todos.</Text>
        </Typography>

        <Card>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} md={6} style={{ textAlign: 'center' }}>
              <Avatar size={96} style={{ background: '#1677ff' }} icon={<SmileOutlined />} />
            </Col>
            <Col xs={24} md={18}>
              <Paragraph style={{ marginTop: 0 }}>
                We build a lightweight todo app to practice modern React and Ant Design.
              </Paragraph>
              <Space size="middle" wrap>
                <Link href="https://github.com/" target="_blank"><GithubOutlined /> GitHub</Link>
                <Link href="mailto:hello@example.com"><MailOutlined /> Contact</Link>
              </Space>
            </Col>
          </Row>
        </Card>
      </Space>
    </div>
  );
}
