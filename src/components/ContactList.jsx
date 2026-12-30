import React from "react";
import { Row, Col, Alert } from "react-bootstrap";
import ContactCard from "./ContactCard";

function ContactList({ contacts, onEdit, onDelete }) {

  if (contacts.length === 0) {
    return (
      <Alert variant="light" className="text-center">
        No contacts found.
      </Alert>
    );
  }

  return (
    <Row className="g-4">

      {contacts.map((contact) => (
        <Col
          xs={12}
          sm={6}
          lg={4}
          key={contact.id}
        >
          <ContactCard
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Col>
      ))}

    </Row>
  );
}

export default ContactList;