import { Outlet, Link } from 'react-router-dom';
import './DashboardLayout.css';

export default function DashboardLayout() {
    return(
        <div>
            <section>
                <aside>
                    <nav>
                        <Link to="/">Pokemons</Link>
                        <Link to="/species">Species (Soon)</Link>
                        <Link to="/move">Move (Soon)</Link>
                        <Link to="/ability">Ability (Soon)</Link>
                        <Link to="/type">Type (Soon)</Link>
                        <Link to="/region">Region (Soon)</Link>
                        <Link to="/item">Item (Soon)</Link>
                        <Link to="/stadium">Stadium (Soon)</Link>
                    </nav>
                </aside>
                <main>
                    <Outlet/>
                </main>
            </section>
            <footer>
                <p>The app made by Muhammadmustafa at 2025.</p>
            </footer>
        </div>
    )
}