import React from "react";
import { Card, Button } from "react-bootstrap";

function ContactCard({ contact, onEdit, onDelete }) {
  return (
    <Card className="contact-card h-100 shadow-sm">
      <Card.Body className="text-center">

        <img
          src={contact.image || "/images/avatar.svg"}
          alt={contact.fullName}
          className="contact-image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/avatar.svg";
          }}
        />

        <Card.Title className="mt-3">
          {contact.fullName}
        </Card.Title>

        <Card.Text className="contact-details">
          <strong>Email:</strong> {contact.email}
          <br />
          <strong>Phone:</strong> {contact.phoneNumber || "Not provided"}
        </Card.Text>

        <div className="d-flex justify-content-center gap-2">

          <Button
            variant="outline-primary"
            onClick={() => onEdit(contact)}
          >
            Edit
          </Button>

          <Button
            variant="outline-danger"
            onClick={() => onDelete(contact.id)}
          >
            Delete
          </Button>

        </div>

      </Card.Body>
    </Card>
  );
}

export default ContactCard;