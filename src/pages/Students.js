import { useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import students from "../data/student";
import { StudentCard } from "../components/StudentCard";
import { Pagination } from "../components/Pagination";

const PAGE_SIZE = 5;
const majors = [...new Set(students.map((s) => s.major))];

export function Students({
  title = "Student List",
  list = students,
  emptyMessage = "No students match your filters.",
}) {
  const [name, setName] = useState("");
  const [major, setMajor] = useState("");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const query = name.trim().toLowerCase();
  const shown = list.filter(
    (s) =>
      s.name.toLowerCase().includes(query) && (!major || s.major === major),
  );
  if (sort !== "default") {
    shown.sort((a, b) => (sort === "asc" ? a.gpa - b.gpa : b.gpa - a.gpa));
  }
  const totalPages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  if (page > totalPages) setPage(totalPages);
  const pageItems = shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <h1 className="mb-4">{title}</h1>
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Form.Control
            type="search"
            placeholder="Search by name"
            aria-label="Search by name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setPage(1);
            }}
          />
        </Col>
        <Col xs={6} md={3}>
          <Form.Select
            aria-label="Filter by major"
            value={major}
            onChange={(e) => {
              setMajor(e.target.value);
              setPage(1);
            }}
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
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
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
        <p className="text-muted">
          {list.length === 0 ? emptyMessage : "No students match your filters."}
        </p>
      ) : (
        <Row className="g-3">
          {pageItems.map((s) => (
            <Col key={s.id} xs={12} md={6} lg={4} xl={3}>
              <StudentCard student={s} />
            </Col>
          ))}
        </Row>
      )}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </>
  );
}
