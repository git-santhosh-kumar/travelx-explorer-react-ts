import AddDestinationForm from "./AddDestinationForm";
import DestinationList from "./DestinationList";

export default function DestinationDashboard() {
  return (
    <div className="container">
      <h1>🌍 TravelX Explorer</h1>
      <AddDestinationForm />
      <DestinationList />
    </div>
  );
}
