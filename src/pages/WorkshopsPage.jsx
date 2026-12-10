// À réaliser pendant l’épreuve : page WorkshopsPage.
// Les données et callbacks arrivent depuis le parent commun.
import WorkshopCard from "../components/WorkshopCard";
import FilterBar from "../components/FilterBar";
import "./WorkshopsPage.css";

export default function WorkshopsPage({ workshops }) {
    return (
        <main>
            <h2 className="page-title">Ateliers</h2>
            <FilterBar />
            <div className="workshops-card-container">
                {workshops.map((workshop) => (
                    <WorkshopCard key={workshop.id} workshop={workshop} />
                ))}
            </div>
        </main>
    );
}