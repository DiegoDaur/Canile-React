import { Heart, Loader2, MapPin, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import type { DogWithShelter } from "../data/canile";
import { cn } from "../utils/cn";
import Button from "./Button";

type DogRowProps = {
    dog: DogWithShelter;
    isFavorite: boolean;
    onToggleFavorite: () => void;
    onEdit: () => void;
    onDelete: () => Promise<void>;
}

const DogRow = ({ dog, isFavorite, onToggleFavorite, onEdit, onDelete }: DogRowProps) => {
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete() {
        setIsDeleting(true);
        try {
            await onDelete();
        } finally {
            setIsDeleting(false);
        }
    }

    return (
        <div className="flex items-center justify-between gap-4 p-4 rounded-3xl border border-gray-300">
            {/* parte sinistra: i dati del cane */}
            <div className="min-w-0">
                <Link to={`/dogs/${dog.id}`} className="font-semibold text-lg hover:underline">
                    {dog.name}
                </Link>
                <p className="opacity-60">
                    {dog.breed} · {dog.ageYears} {dog.ageYears === 1 ? 'anno' : 'anni'} · taglia {dog.size}
                </p>
                <p className="opacity-60 flex items-center gap-1">
                    <MapPin className="size-4" />
                    {dog.shelter ? `${dog.shelter.name}, ${dog.shelter.city}` : 'Rifugio sconosciuto'}
                </p>
                <p className={cn("text-sm", dog.vaccinated ? "text-green-600" : "text-orange-600")}>
                    {dog.vaccinated ? 'Vaccinato' : 'Non vaccinato'}
                </p>
            </div>

            {/* parte destra: i bottoni */}
            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    variant="secondary"
                    onlyIcon
                    aria-pressed={isFavorite}
                    aria-label={isFavorite ? `Togli ${dog.name} dai preferiti` : `Aggiungi ${dog.name} ai preferiti`}
                    onClick={onToggleFavorite}
                >
                    <Heart className={cn(isFavorite && "text-red-500 fill-red-500")} />
                </Button>
                <Button type="button" variant="secondary" onlyIcon aria-label={`Modifica ${dog.name}`} onClick={onEdit}>
                    <Pencil />
                </Button>
                <Button
                    type="button"
                    variant="danger"
                    onlyIcon
                    disabled={isDeleting}
                    aria-label={`Elimina ${dog.name}`}
                    onClick={handleDelete}
                >
                    {isDeleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
                </Button>
            </div>
        </div>
    )
}

export default DogRow
