import { ArrowLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { createDog, FormError, getDogs, getShelters } from "../api/canile"
import Button from "../components/Button"
import DogForm from "../components/DogForm"
import ErrorBox from "../components/ErrorBox"
import Loading from "../components/Loading"
import type { DogInput, DogWithShelter, Shelter } from "../data/canile"

type NewDogState =
    | { status: 'loading' }
    | { status: 'error' }
    | { status: 'success'; shelters: Shelter[]; dogs: DogWithShelter[] };

const NewDogPage = () => {
    const navigate = useNavigate();
    const [state, setState] = useState<NewDogState>({ status: 'loading' });
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        document.title = "Nuovo cane | Canile"
    }, [])

    useEffect(() => {
        const controller = new AbortController();
        setState({ status: 'loading' });

        Promise.all([getShelters(controller.signal), getDogs("", controller.signal)])
            .then(([shelters, dogs]) => setState({ status: 'success', shelters, dogs }))
            .catch(() => {
                if (!controller.signal.aborted) {
                    setState({ status: 'error' });
                }
            });

        return () => controller.abort();
    }, [reloadKey])

   
    async function onAddDog(data: DogInput) {
        if (state.status !== 'success') return;

        const isDuplicate = state.dogs.some(dog =>
            dog.shelterId === data.shelterId && dog.name.toLowerCase() === data.name.toLowerCase()
        );
        if (isDuplicate) {
            throw new FormError('In questo rifugio c\'è già un cane con questo nome.');
        }

        await createDog(data);
        navigate('/');
    }

    return (
        <>
            <div className="flex items-center gap-3 mb-8">
                <Link to="/">
                    <Button onlyIcon variant="secondary" aria-label="Torna alla lista">
                        <ArrowLeft />
                    </Button>
                </Link>
                <h1 className="font-bold text-4xl">Aggiungi cane</h1>
            </div>

            {state.status === 'loading' && <Loading />}
            {state.status === 'error' && (
                <ErrorBox
                    message="Non riesco a caricare i rifugi. Il server è acceso?"
                    onRetry={() => setReloadKey(k => k + 1)}
                />
            )}
            {state.status === 'success' && <DogForm shelters={state.shelters} onSubmit={onAddDog} />}
        </>
    )
}

export default NewDogPage
