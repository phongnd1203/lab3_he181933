import students from "../data/student";
import { useFavorites } from "../hooks/useFavorites";
import { Students } from "./Students";

export function Favorites() {
  const { isFavorite } = useFavorites();

  return (
    <Students
      title="Favorite Students"
      list={students.filter((s) => isFavorite(s.id))}
      emptyMessage="No favorite students yet."
    />
  );
}
