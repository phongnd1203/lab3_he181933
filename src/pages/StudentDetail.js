import { Row, Col, Table, Button, Alert } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import students from "../data/student";

const majorNames = {
  SE: "Software Engineering",
  BA: "Business Administration",
  MC: "Multimedia Communications",
};

export function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <Alert variant="warning">
        No student found with ID <strong>{id}</strong>.{" "}
        <Alert.Link as={Link} to="/students">
          Back to student list
        </Alert.Link>
      </Alert>
    );
  }

  return (
    <>
      <Button
        as={Link}
        to="/students"
        variant="outline-secondary"
        className="mb-4"
      >
        ← Back to Students
      </Button>
      <Row className="g-4 align-items-center">
        <Col md={4} className="text-center">
          <img
            src={`${process.env.PUBLIC_URL}/avatar.jpeg`}
            alt={student.name}
            width={200}
            height={200}
            className="rounded-circle img-fluid"
            style={{ objectFit: "cover" }}
          />
        </Col>
        <Col md={8}>
          <h1>Student Information</h1>
          <Table bordered striped>
            <tbody>
              <tr>
                <th scope="row">Student ID</th>
                <td>{student.id}</td>
              </tr>
              <tr>
                <th scope="row">Name</th>
                <td>{student.name}</td>
              </tr>
              <tr>
                <th scope="row">Major</th>
                <td>
                  {student.major} ({majorNames[student.major] ?? "Unknown"})
                </td>
              </tr>
              <tr>
                <th scope="row">GPA</th>
                <td className="fw-bold">{student.gpa.toFixed(2)}</td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </>
  );
}
