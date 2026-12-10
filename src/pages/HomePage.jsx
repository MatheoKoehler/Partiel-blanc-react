// À réaliser pendant l’épreuve : page HomePage.
// Les données et callbacks arrivent depuis le parent commun.
import "./HomePage.css";

export default function HomePage({ profils, currentProfil, setCurrentProfil, reservations }) {
	return (
		<>
			<main>
				<h2 className="page-title">Accueil</h2>
				<div className="container">
					<p className="page-description">Bienvenue sur Lumen, votre plateforme pour découvrir des ateliers et des expériences uniques.</p>
					<p className="page-description">Explorez nos différentes catégories pour trouver l'atelier qui vous convient.</p>
				</div>

				<div className="container">
					{currentProfil === null ? (
						<section>
							<h2>Profils</h2>
							<p>Veuillez choisir un profil :</p>
							<div className="profil-buttons">
								{profils.map((profil) => (
									<button className="profil-button" key={profil.id} onClick={() => setCurrentProfil(profil)}>
										{profil.nom}
									</button>
								))}
							</div>
						</section>
					) : (
						<section>
							<h2>Bonjour, {currentProfil.nom}</h2>
                            <p>Bienvenue sur votre espace personnel.</p>
                            <p>Vous êtes inscrit à {reservations.length} Ateliers</p>
							<button onClick={() => setCurrentProfil(null)}>Se déconnecter</button>
						</section>
					)}
				</div>
			</main>
		</>
	);
}
