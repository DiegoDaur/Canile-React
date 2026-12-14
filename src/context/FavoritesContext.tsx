import { createContext, use, useState, type ReactNode } from "react";

type FavoritesContextType = {
    favoriteIds: string[];
    isFavorite: (id: string) => boolean;
    toggleFavorite: (id: string) => void;
    removeFavorite: (id: string) => void;
}
export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

type FavoritesProviderProps = {
    children: ReactNode;
}

const FavoritesProvider = ({ children }: FavoritesProviderProps) => {
    const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

    function isFavorite(id: string) {
        return favoriteIds.includes(id);
    }

    function toggleFavorite(id: string) {
        setFavoriteIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    }

    function removeFavorite(id: string) {
        setFavoriteIds(prev => prev.filter(x => x !== id));
    }

    return (
        <FavoritesContext value={{
            favoriteIds,
            isFavorite,
            toggleFavorite,
            removeFavorite,
        }}>{children}</FavoritesContext>
    )
}

export default FavoritesProvider


export function useFavorites() {
    const context = use(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites deve essere usato da un componente che è all\'interno di <FavoritesProvider />')
    }
    return context;
}
