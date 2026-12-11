import ReservationDashboard from "@/components/ReservationDashboard";

export const metadata = {
  title: "Reservations | Daryl & Cham",
  robots: { index: false, follow: false }
};

export default function ReservationsPage() {
  return <ReservationDashboard />;
}
