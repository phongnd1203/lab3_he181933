import { Card, Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";

export function StudentCard({ student }) {
  const { id, name, major, gpa } = student;
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(id);

  return (
    <Card className="h-100">
      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex align-items-center gap-3 mb-3">
          <img
            src={`${process.env.PUBLIC_URL}/avatar.jpeg`}
            alt={name}
            width={64}
            height={64}
            className="rounded-circle flex-shrink-0"
            style={{ objectFit: "cover" }}
          />
          <div>
            <Card.Subtitle className="text-muted mb-1">{id}</Card.Subtitle>
            <Card.Title className="mb-2 text-nowrap">{name}</Card.Title>
            <div className="d-flex justify-content-between align-items-start mb-2">
              <Badge bg="primary">{major}</Badge>
              <Card.Text>
                GPA: <span className="fw-bold">{gpa.toFixed(2)}</span>
              </Card.Text>
            </div>
          </div>
        </div>
        <div className="d-flex gap-2 mt-auto">
          <Button
            as={Link}
            to={`/students/${id}`}
            variant="outline-primary"
            className="flex-fill"
          >
            <span>👁️</span>
            Details
          </Button>
          <Button
            variant={favorite ? "secondary" : "primary"}
            className="flex-fill"
            aria-pressed={favorite}
            onClick={() => toggleFavorite(id)}
          >
            <span aria-hidden="true">⭐</span>
            {favorite ? "Favorited" : "Favorite"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
