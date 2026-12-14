import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { deleteDog, getDogs, getShelters } from "../api/canile";
import Button from "../components/Button";
import DogRow from "../components/DogRow";
import ErrorBox from "../components/ErrorBox";
import Loading from "../components/Loading";
import { useFavorites } from "../context/FavoritesContext";
import type { DogWithShelter, Shelter } from "../data/canile";

type DogsState =
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'success'; dogs: DogWithShelter[] };

function DogsPage() {
    const [state, setState] = useState<DogsState>({ status: 'loading' });
    const [shelters, setShelters] = useState<Shelter[]>([]);
    const [deleteError, setDeleteError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const navigate = useNavigate();
    const { isFavorite, toggleFavorite, removeFavorite } = useFavorites();

    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get('search') ?? "";
    const shelterId = searchParams.get('shelter') ?? "";

    
    function setParam(key: string, value: string) {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            if (value) {
                next.set(key, value);
            } else {
                next.delete(key);
            }
            return next;
        }, { replace: true });
    }

    useEffect(() => {
        document.title = "Canile"
    }, [])

    // prima fetch: i rifugi (una volta sola, non a ogni lettera digitata)
    useEffect(() => {
        const controller = new AbortController();
        getShelters(controller.signal)
            .then(setShelters)
            .catch(() => {
            });
        return () => controller.abort();
    }, [reloadKey])

   
    useEffect(() => {
        const controller = new AbortController();
        setState({ status: 'loading' });
        setDeleteError("");

        getDogs(search, controller.signal, shelterId)
            .then(dogs => setState({ status: 'success', dogs }))
            .catch(() => {
                if (!controller.signal.aborted) {
                    setState({ status: 'error' });
                }
            });

        return () => controller.abort();
    }, [search, shelterId, reloadKey])


    async function onDeleteDog(id: string) {
        setDeleteError("");
        try {
            await deleteDog(id);
        } catch {
            setDeleteError('Non sono riuscito a eliminare il cane. La lista non è cambiata.');
            return;
        }
        setState(prev => prev.status === 'success'
            ? { status: 'success', dogs: prev.dogs.filter(dog => dog.id !== id) }
            : prev
        );
        
        removeFavorite(id);
    }

    return (
        <>
            {/* titolo */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="font-bold text-4xl">I nostri cani</h1>
                <Link to="/dogs/new">
                    <Button>
                        <Plus /> Aggiungi cane
                    </Button>
                </Link>
            </div>

            {/* ricerca e filtro per rifugio */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                    value={search}
                    onChange={e => setParam('search', e.target.value)}
                    type="search"
                    className="rounded-full bg-gray-200 p-4 w-full"
                    placeholder="Cerca per nome..."
                />
                {shelters.length > 0 && (
                    <select
                        value={shelterId}
                        onChange={e => setParam('shelter', e.target.value)}
                        className="rounded-full bg-gray-200 p-4 w-full sm:w-64"
                        aria-label="Filtra per rifugio"
                    >
                        <option value="">Tutti i rifugi</option>
                        {shelters.map(shelter => (
                            <option key={shelter.id} value={shelter.id}>
                                {shelter.name} ({shelter.city})
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {deleteError && <p className="text-red-500 mb-4" role="alert">{deleteError}</p>}

            {/* lista */}
            {state.status === 'loading' && <Loading />}

            {state.status === 'error' && (
                <ErrorBox
                    message="Non riesco a caricare i cani. Il server è acceso?"
                    onRetry={() => setReloadKey(k => k + 1)}
                />
            )}

            {state.status === 'success' && (
                state.dogs.length === 0
                    ? <p>{search || shelterId ? 'Nessun cane trovato con questi filtri.' : 'Non ci sono cani!'}</p>
                    : <div className="flex flex-col gap-4">
                        {state.dogs.map(dog =>
                            <DogRow
                                key={dog.id}
                                dog={dog}
                                isFavorite={isFavorite(dog.id)}
                                onToggleFavorite={() => toggleFavorite(dog.id)}
                                onEdit={() => navigate(`/dogs/${dog.id}`)}
                                onDelete={() => onDeleteDog(dog.id)}
                            />
                        )}
                    </div>
            )}
        </>
    )
}

export default DogsPage
