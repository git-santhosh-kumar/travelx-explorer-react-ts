import { useGetDestinationsQuery } from "../../../app/api";
import DestinationCard from "./DestinationCard";

export default function DestinationList() {
  const { data, isLoading, isError } = useGetDestinationsQuery();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading destinations</p>;

  return (
    <div className="grid">
      {data?.map((dest: any) => (
        <DestinationCard key={dest.id} destination={dest} />
      ))}
    </div>
  );
}
