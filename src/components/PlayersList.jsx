
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Player from "./Player";
import players from "../players";

function PlayersList() {
  return (
    <Container className="mt-5">
      <Row>
        {players.map((player) => (
          <Col
            xs={12}
            sm={6}
            md={6}
            lg={3}
            className="mb-4"
            key={player.name}
          >
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;


