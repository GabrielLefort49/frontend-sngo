import { NavLink } from "react-router-dom";

export function Header() {
    return (
         <header>
            <nav>
                <NavLink to="/">Accueil</NavLink>
                <NavLink to="/stories">Histoires</NavLink>
                <NavLink to="/login">Connexion</NavLink>
            </nav>
        </header>
    );
}

export default Header