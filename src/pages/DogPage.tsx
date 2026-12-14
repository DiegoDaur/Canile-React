import { ArrowLeft, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getDog, getShelters, NotFoundError, updateDog } from "../api/canile";
import Button from "../components/Button";
import DogForm from "../components/DogForm";
import ErrorBox from "../components/ErrorBox";
import Loading from "../components/Loading";
import NotFound from "../components/NotFound";
import type { DogInput, DogWithShelter, Shelter } from "../data/canile";


type DogState =
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'notFound' }
    | { status: 'success'; dog: DogWithShelter; shelters: Shelter[] };

const DogPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [state, setState] = useState<DogState>({ status: 'loading' });
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        document.title = "Cane | Canile"
    }, [])

    useEffect(() => {
        if (!id) return;
        const controller = new AbortController();
        setState({ status: 'loading' });

        Promise.all([getDog(id, controller.signal), getShelters(controller.signal)])
            .then(([dog, shelters]) => {
                setState({ status: 'success', dog, shelters });
                document.title = `${dog.name} | Canile`;
            })
            .catch(err => {
                if (controller.signal.aborted) return;
                setState(err instanceof NotFoundError ? { status: 'notFound' } : { status: 'error' });
            });

        return () => controller.abort();
    }, [id, reloadKey])

    async function onUpdateDog(data: DogInput) {
        if (!id) return;
        await updateDog(id, data);
        navigate('/');
    }

    if (state.status === 'loading') return <Loading />;

    if (state.status === 'notFound') {
        return <NotFound title="Cane non trovato" text="Questo cane non esiste (o è stato eliminato)." />;
    }

    if (state.status === 'error') {
        return <ErrorBox message="Non riesco a caricare il cane. Il server è acceso?" onRetry={() => setReloadKey(k => k + 1)} />;
    }

    const { dog, shelters } = state;

    return (
        <>
            <div className="flex items-center gap-3 mb-6">
                <Link to="/">
                    <Button onlyIcon variant="secondary" aria-label="Torna alla lista">
                        <ArrowLeft />
                    </Button>
                </Link>
                <h1 className="font-bold text-4xl">{dog.name}</h1>
            </div>

            {/* dettaglio */}
            <div className="rounded-3xl border border-gray-300 p-4 mb-8">
                <p>{dog.breed} · {dog.ageYears} {dog.ageYears === 1 ? 'anno' : 'anni'} · taglia {dog.size}</p>
                <p>{dog.vaccinated ? 'Vaccinato' : 'Non vaccinato'}</p>
                <p className="flex items-center gap-1 opacity-60 mt-2">
                    <MapPin className="size-4" />
                    {dog.shelter ? `${dog.shelter.name}, ${dog.shelter.city}` : 'Rifugio sconosciuto'}
                </p>
            </div>

            
            <h2 className="font-bold text-2xl mb-4">Modifica</h2>
            <DogForm key={dog.id} defaultValues={dog} shelters={shelters} onSubmit={onUpdateDog} />
        </>
    )
}

export default DogPage
