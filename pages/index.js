import React, { useState } from 'react';
import { Typography, Button, Divider, Space, Card, message } from 'antd';

const { Title, Paragraph } = Typography;

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Cherryl Callista Cheniago", phone: "+62 813-1777-9538" },
    { id: 2, name: "A lady with a thick mask", phone: "+62 813-1777-9538" },
  ]);

  const handleCall = (phone) => {
    message.info(`Calling ${phone}...`);
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    message.success('Contact deleted');
  };

  return (
    <Card style={{ maxWidth: 640, margin: '32px auto', padding: 24 }}>
      <Title level={2}>Emergency Contacts</Title>

      {contacts.map((contact, idx) => (
        <div key={contact.id}>
          <Paragraph>
            <strong>{contact.name}</strong>
            <br />
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </Paragraph>

          <Space>
            <Button type="primary" onClick={() => handleCall(contact.phone)}>
              Call
            </Button>

            <Button danger onClick={() => handleDelete(contact.id)}>
              Delete
            </Button>
          </Space>

          {/* divider between contacts */}
          {idx !== contacts.length - 1 && <Divider />}
        </div>
      ))}

      <Divider />

      <Button ghost onClick={() => message.info('Going back')}>
        Back
      </Button>
    </Card>
  );
}
