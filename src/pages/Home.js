import { Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import students from "../data/student";

const counts = students.reduce((acc, s) => {
  acc[s.major] = (acc[s.major] || 0) + 1;
  return acc;
}, {});

const stats = [["Total Students", students.length], ...Object.entries(counts)];

const icons = { "Total Students": "👥", SE: "💻", BA: "📊", MC: "🎬" };

export function Home() {
  return (
    <div className="text-center">
      <h1>Student Management System</h1>
      <p className="text-muted">
        Manage and explore student information easily.
      </p>
      <Row className="g-3 mt-3">
        {stats.map(([label, count]) => (
          <Col key={label} xs={12} md={6} xl={3}>
            <Card>
              <Card.Body className="d-flex align-items-center gap-3 text-start p-4">
                <span className="fs-1" aria-hidden="true">
                  {icons[label] || "🎓"}
                </span>
                <div>
                  <Card.Title className="text-nowrap">{label}</Card.Title>
                  <Card.Text className="display-6 fw-bold">{count}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Button as={Link} to="/students" size="lg" className="mt-4 fw-bold">
        <span>📋</span>
        View Student List
      </Button>
    </div>
  );
}
