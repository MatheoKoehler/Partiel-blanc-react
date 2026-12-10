// À réaliser pendant l’épreuve : composant Header.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.
import "./Header.css";
import ProfileSelect from "./ProfileSelect";

export default function Header() {
	return (
		<header className="site-header">
			<a href="/">
				<h1 className="header-title" >Lumen</h1>
			</a>
			<nav className="site-nav">
				<a href="/" className="nav-link">
					<i className="fa-regular fa-house"></i>
				</a>
				
                <a href="/ateliers" className="nav-link">
					<i className="fa-regular fa-calendar"></i>
				</a>
				<a href="/reservations" className="nav-link">
					<i className="fa-regular fa-bookmark"></i>
				</a>
			</nav>
		</header>
	);
}
