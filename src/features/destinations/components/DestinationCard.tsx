import type { Destination } from "../types";
import { useDeleteDestinationMutation } from "../../../app/api";

interface Props {
  destination: Destination;
}

export default function DestinationCard({ destination }: Props) {
  const [deleteDestination] = useDeleteDestinationMutation();

  return (
    <div className="card">
      <img src={destination.image} alt={destination.name} />
      <h3>{destination.name}</h3>
      <p>{destination.city} • {destination.category}</p>
      <p>⭐ {destination.rating}</p>
      <p>{destination.priceRange}</p>

      <button onClick={() => deleteDestination(destination.id!)}>
        Delete
      </button>
    </div>
  );
}
