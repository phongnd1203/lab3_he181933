import { useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import students from "../data/student";
import { StudentCard } from "../components/StudentCard";

const majors = [...new Set(students.map((s) => s.major))];

export function Students() {
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [sort, setSort] = useState("default");

  const query = name.trim().toLowerCase();
  const shown = students.filter(
    (s) =>
      s.name.toLowerCase().includes(query) && (!major || s.major === major),
  );
  if (sort !== "default") {
    shown.sort((a, b) => (sort === "asc" ? a.gpa - b.gpa : b.gpa - a.gpa));
  }

  return (
    <>
      <h1 className="mb-4">Student List</h1>
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Form.Control
            type="search"
            placeholder="Search by name"
            aria-label="Search by name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Col>
        <Col xs={6} md={3}>
          <Form.Select
            aria-label="Filter by major"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          >
            <option value="">All majors</option>
            {majors.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col xs={6} md={3}>
          <Form.Select
            aria-label="Sort by GPA"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="asc">GPA: Low to High</option>
            <option value="desc">GPA: High to Low</option>
          </Form.Select>
        </Col>
        <Col
          md={2}
          className="align-self-center text-md-end"
          aria-live="polite"
        >
          Total: <span className="fw-bold">{shown.length}</span>{" "}
          {shown.length === 1 ? "student" : "students"}
        </Col>
      </Row>
      {shown.length === 0 ? (
        <p className="text-muted">No students match your filters.</p>
      ) : (
        <Row className="g-3">
          {shown.map((s) => (
            <Col key={s.id} xs={12} md={6} lg={4} xl={3}>
              <StudentCard student={s} />
            </Col>
          ))}
        </Row>
      )}
    </>
  );
}
