import { Routes, Route } from "react-router";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import WorkshopsPage from "./pages/WorkshopsPage";
import ReservationsPage from "./pages/ReservationsPage";
import Header from "./components/Header";
import getApi from "./hooks/getApi";
import footer from "./components/Footer"

// SUJET BLANC — POINT DE DÉPART (SANS CORRECTION)
// Étape 1 : composer l'en-tête et les trois routes.
// Étape 2 : charger les données JSON Server avec useEffect.
// Étape 3 : remonter l'état du profil actif dans ce composant.
// Étape 4 : transmettre les props et callbacks aux pages.

export default function App() {
	{
		/* État pour les informations des profils et du profil courant */
	}
	const [profils, setProfils] = useState([]);
	const [currentProfil, setCurrentProfil] = useState(() => {
		try {
			return JSON.parse(localStorage.getItem("currentProfil")) || null;
		} catch {
			return null;
		}
	});
	useEffect(() => {
		if (currentProfil === null) {
			localStorage.removeItem("currentProfil");
		} else {
			localStorage.setItem("currentProfil", JSON.stringify(currentProfil));
		}
	}, [currentProfil]);
	useEffect(() => {
		getApi("http://localhost:3001/profils").then(setProfils);
	}, []);

	const [reservations, setReservations] = useState([]);
	useEffect(() => {
		let active = true;
		setReservations([]);
		if (currentProfil !== null) {
			getApi(`http://localhost:3001/reservations?profilId=${currentProfil.id}`).then((data) => {
				if (active) setReservations(data);
			});
		}
		return () => {
			active = false;
		};
	}, [currentProfil]);

	{
		/* État pour les informations des ateliers */
	}
	const [workshops, setWorkshops] = useState([]);
	useEffect(() => {
		getApi("http://localhost:3001/ateliers").then(setWorkshops);
	}, []);

	{
		/* État pour les reservations du profil actif */
	}
	const [activeReservations, setActiveReservations] = useState([]);
	useEffect(() => {
		if (currentProfil !== null) {
			getApi(`http://localhost:3001/reservations?profilId=${currentProfil.id}`).then(setActiveReservations);
		} else {
			setActiveReservations([]);
		}
	}, [currentProfil]);

	const activeWorkshops = workshops.filter((workshop) =>
		activeReservations.some((reservation) => String(reservation.atelierId) === String(workshop.id))
	);

	return (
		<>
			<Header />
			<Routes>
				<Route path="/" element={<HomePage profils={profils} currentProfil={currentProfil} setCurrentProfil={setCurrentProfil} reservations={reservations} />} />
				<Route path="/ateliers" element={<WorkshopsPage workshops={workshops} />} />
				<Route path="/reservations" element={<ReservationsPage reservations={activeWorkshops} />} />
			</Routes>
			<Footer />
		</>
	);
}
