import React from "react";
import { Card } from "react-bootstrap";

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl,
}) {
  return (
    <Card
      className="shadow-sm h-100"
      style={{
        width: "100%",
        borderRadius: "15px",
        overflow: "hidden",
      }}
    >
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        style={{
          height: "250px",
          objectFit: "cover",
        }}
      />

      <Card.Body>
        <Card.Title className="text-center fw-bold">
          {name}
        </Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
        </Card.Text>

        <Card.Text>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>

        <Card.Text>
          <strong>Jersey Number:</strong> {jerseyNumber}
        </Card.Text>

        <Card.Text>
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://placehold.co/400x300?text=Player",
};

export default Player;

