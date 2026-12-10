import { Pagination as BsPagination } from "react-bootstrap";

export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <BsPagination className="justify-content-center mt-4">
      <BsPagination.Prev disabled={page === 1} onClick={() => onChange(page - 1)} />
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <BsPagination.Item key={p} active={p === page} onClick={() => onChange(p)}>
          {p}
        </BsPagination.Item>
      ))}
      <BsPagination.Next
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      />
    </BsPagination>
  );
}
