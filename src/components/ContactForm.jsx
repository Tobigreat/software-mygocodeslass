import React, { useState, useEffect } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";

const emptyForm = {
  fullName: "",
  email: "",
  phoneNumber: "",
  image: "",
};

function ContactForm({ onSave, editingContact, onCancel }) {

  const [formData, setFormData] = useState(emptyForm);

  const [error, setError] = useState("");

  // Pre-fill the form when editing a contact
  useEffect(() => {

    if (editingContact) {
      setFormData({
        fullName: editingContact.fullName,
        email: editingContact.email,
        phoneNumber: editingContact.phoneNumber,
        image: editingContact.image,
      });
    } else {
      setFormData(emptyForm);
    }

    setError("");

  }, [editingContact]);

  // Handle changes in the input fields
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  // Handle form submission
  const handleSubmit = (e) => {

    e.preventDefault();

    // Remove unnecessary spaces
    const cleanedData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      image: formData.image.trim(),
    };

    // Validate required fields
    if (!cleanedData.fullName || !cleanedData.email) {
      setError("Full name and email are required.");
      return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanedData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Send contact data to App.jsx
    onSave(cleanedData);

    // Reset the form
    setFormData(emptyForm);
    setError("");
  };

  return (
    <Card className="form-card shadow-sm mb-4">

      <Card.Body>

        <h4 className="mb-4">
          {editingContact ? "Edit Contact" : "Add New Contact"}
        </h4>

        {error && (
          <Alert variant="danger">{error}</Alert>
        )}

        <Form onSubmit={handleSubmit} noValidate>

          <Form.Group className="mb-3" controlId="fullName">
            <Form.Label>Full Name *</Form.Label>

            <Form.Control
              type="text"
              name="fullName"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email Address *</Form.Label>

            <Form.Control
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="phoneNumber">
            <Form.Label>Phone Number</Form.Label>

            <Form.Control
              type="tel"
              name="phoneNumber"
              placeholder="Enter phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="image">
            <Form.Label>Image URL</Form.Label>

            <Form.Control
              type="url"
              name="image"
              placeholder="https://example.com/photo.jpg"
              value={formData.image}
              onChange={handleChange}
            />
          </Form.Group>

          <div className="d-flex gap-2">

            <Button type="submit" variant="primary">
              {editingContact ? "Update Contact" : "Add Contact"}
            </Button>

            {editingContact && (
              <Button
                type="button"
                variant="secondary"
                onClick={onCancel}
              >
                Cancel
              </Button>
            )}

          </div>

        </Form>

      </Card.Body>

    </Card>
  );
}

export default ContactForm;