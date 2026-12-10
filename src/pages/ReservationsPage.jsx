// À réaliser pendant l’épreuve : page ReservationsPage.
// Les données et callbacks arrivent depuis le parent commun.
import WorkshopCard from "../components/WorkshopCard";
import "./ReservationsPage.css";

{
	/*afficher les réservations initiales du profil actif en croisant les collections reservations et ateliers, avec un état vide pertinent.*/
}
export default function ReservationsPage({ reservations }) {
	return (
		<main>
			<h2 className="page-title">Réservations</h2>
			{reservations.length === 0 ? (
				<div>Veuiller vous connectez pour voir vos reservations</div>
			) : (
				<div className="reservations-list">
					{reservations.map((reservation) => (
						<WorkshopCard key={reservation.id} workshop={reservation} />
					))}
				</div>
			)}
		</main>
	);
}