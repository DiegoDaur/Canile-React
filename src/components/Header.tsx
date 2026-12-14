import { Dog, Heart } from "lucide-react";
import { Link } from "react-router";
import { useFavorites } from "../context/FavoritesContext";

const Header = () => {
    const { favoriteIds } = useFavorites();

    return (
        <header className="bg-gray-200 p-4 sticky top-0 z-10">
            <div className="max-w-2xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                    <Dog /> Canile
                </Link>
                {/* quanti sono i preferiti: lo stato sta nel context, quindi è uguale su tutte le pagine */}
                <p className="flex items-center gap-2 font-semibold" aria-label={`Cani preferiti: ${favoriteIds.length}`}>
                    <Heart className="text-red-500 fill-red-500" />
                    {favoriteIds.length}
                </p>
            </div>
        </header>
    )
}

export default Header
