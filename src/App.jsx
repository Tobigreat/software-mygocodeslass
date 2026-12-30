import React, { useState, useEffect } from "react";

import { Container, Row, Col } from "react-bootstrap";

import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";

import "./App.css";

const STORAGE_KEY = "contacthub_contacts";

// Default contacts
const defaultContacts = [
  {
    id: 1,
    fullName: "Adebayo James",
    email: "adebayo@example.com",
    phoneNumber: "08010000001",
    image: "",
  },
  {
    id: 2,
    fullName: "Grace Johnson",
    email: "grace@example.com",
    phoneNumber: "08010000002",
    image: "",
  },
  {
    id: 3,
    fullName: "Oluwaseun David",
    email: "seun@example.com",
    phoneNumber: "08010000003",
    image: "",
  },
];

function App() {

  // Application states
  const [contacts, setContacts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [sortOrder, setSortOrder] = useState("asc");

  const [editingContact, setEditingContact] = useState(null);

  const [isLoaded, setIsLoaded] = useState(false);

  // Load contacts from localStorage
  useEffect(() => {

    try {

      const savedContacts = localStorage.getItem(STORAGE_KEY);

      if (savedContacts !== null) {

        const parsedContacts = JSON.parse(savedContacts);

        setContacts(
          Array.isArray(parsedContacts)
            ? parsedContacts
            : defaultContacts
        );

      } else {

        setContacts(defaultContacts);

      }

    } catch (error) {

      console.error("Error loading contacts:", error);

      setContacts(defaultContacts);

    }

    setIsLoaded(true);

  }, []);

  // Save contacts whenever the contacts list changes
  useEffect(() => {

    if (isLoaded) {

      try {

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(contacts)
        );

      } catch (error) {

        console.error("Error saving contacts:", error);

      }

    }

  }, [contacts, isLoaded]);

  // Add or update a contact
  const handleSaveContact = (contactData) => {

    if (editingContact) {

      // Update existing contact
      setContacts((previousContacts) =>
        previousContacts.map((contact) =>
          contact.id === editingContact.id
            ? { ...contact, ...contactData }
            : contact
        )
      );

      setEditingContact(null);

    } else {

      // Create new contact
      const newContact = {
        id: crypto.randomUUID(),
        ...contactData,
      };

      setContacts((previousContacts) => [
        ...previousContacts,
        newContact,
      ]);

    }

  };

  // Select a contact for editing
  const handleEditContact = (contact) => {

    setEditingContact(contact);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  // Delete a contact
  const handleDeleteContact = (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this contact?"
    );

    if (!confirmed) {
      return;
    }

    setContacts((previousContacts) =>
      previousContacts.filter(
        (contact) => contact.id !== id
      )
    );

    if (editingContact?.id === id) {
      setEditingContact(null);
    }

  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  // Filter and sort contacts
  const filteredContacts = contacts
    .filter((contact) =>
      contact.fullName
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase())
    )
    .sort((a, b) => {

      if (sortOrder === "asc") {
        return a.fullName.localeCompare(b.fullName);
      }

      return b.fullName.localeCompare(a.fullName);

    });

  return (
    <div className="app">

      <header className="app-header">

        <Container>

          <h1>ContactHub</h1>

          <p>Manage your personal and professional contacts</p>

        </Container>

      </header>

      <Container className="py-5">

        <Row className="mb-4 g-3">

          <Col xs={6}>

            <div className="stat-card">

              <p>Total Contacts</p>

              <h2>{contacts.length}</h2>

            </div>

          </Col>

          <Col xs={6}>

            <div className="stat-card">

              <p>Showing Contacts</p>

              <h2>{filteredContacts.length}</h2>

            </div>

          </Col>

        </Row>

        <Row>

          <Col lg={4}>

            <ContactForm
              onSave={handleSaveContact}
              editingContact={editingContact}
              onCancel={handleCancelEdit}
            />

          </Col>

          <Col lg={8}>

            <h3 className="mb-3">My Contacts</h3>

            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
            />

            {isLoaded ? (

              <ContactList
                contacts={filteredContacts}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
              />

            ) : (

              <p>Loading contacts...</p>

            )}

          </Col>

        </Row>

      </Container>

      <footer className="app-footer">

        <p>
          ContactHub &copy; {new Date().getFullYear()}
          {" | "}Built with React
        </p>

      </footer>

    </div>
  );
}

export default App;