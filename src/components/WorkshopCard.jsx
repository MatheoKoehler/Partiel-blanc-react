// À réaliser pendant l’épreuve : composant WorkshopCard.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.
import "./WorkshopCard.css";

export default function WorkshopCard({ workshop }) {
	return (
		<div className="workshop-card">
            <img className="workshop-card-image" src={workshop.image} alt={workshop.titre} />
			<h2>{workshop.titre}</h2>
			<p>{workshop.categorie}</p>
            <p>durée : {workshop.duree} minutes</p>
            <p> places : {workshop.places}</p>
            <h3> description :</h3>
            <p>{workshop.description}</p>
		</div>
	);
}
