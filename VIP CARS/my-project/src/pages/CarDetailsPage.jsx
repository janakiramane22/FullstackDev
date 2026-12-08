import { useParams } from "react-router-dom";

export function CarDetailsPage() {
  const { id } = useParams();

  return (
    <section>
      <h1>VIP CARS — Car Details</h1>
      <p>Day 01 route placeholder{id ? ` (Vehicle ID: ${id})` : ""}.</p>
    </section>
  );
}
