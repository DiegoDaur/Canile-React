import type { DogInput, DogWithShelter, Shelter } from "../data/canile";
import { env } from "../utils/env";

export class NotFoundError extends Error { }

export class FormError extends Error { }

// Controlla la risposta del server e restituisce i dati ricevuti.
async function handleResponse<T>(res: Response): Promise<T> {
    if (res.status === 404) {
        throw new NotFoundError();
    }
    if (!res.ok) {
        throw new Error(`Errore del server (${res.status})`);
    }
    return (await res.json()) as T;
}

const jsonHeaders = { 'Content-Type': 'application/json' };

// signal serve ad annullare la richiesta quando non ci interessa più la risposta
// shelterId vuoto = tutti i rifugi
export async function getDogs(search: string, signal: AbortSignal, shelterId = '') {
    const params = new URLSearchParams({ _embed: 'shelter' });
    if (search.trim()) {
        params.set('name:contains', search.trim());
    }

    const res = await fetch(`${env.backendUrl}/dogs?${params}`, { signal });
    const dogs = await handleResponse<DogWithShelter[]>(res);

    return shelterId ? dogs.filter(dog => dog.shelterId === shelterId) : dogs;
}

export async function getDog(id: string, signal: AbortSignal) {
    const res = await fetch(`${env.backendUrl}/dogs/${encodeURIComponent(id)}?_embed=shelter`, { signal });
    return handleResponse<DogWithShelter>(res);
}

export async function createDog(data: DogInput) {
    const res = await fetch(`${env.backendUrl}/dogs`, {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(data),
    });
    return handleResponse<DogWithShelter>(res);
}

export async function updateDog(id: string, data: DogInput) {
    const res = await fetch(`${env.backendUrl}/dogs/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(data),
    });
    return handleResponse<DogWithShelter>(res);
}

export async function deleteDog(id: string) {
    const res = await fetch(`${env.backendUrl}/dogs/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return handleResponse<DogWithShelter>(res);
}

export async function getShelters(signal: AbortSignal) {
    const res = await fetch(`${env.backendUrl}/shelters`, { signal });
    return handleResponse<Shelter[]>(res);
}
