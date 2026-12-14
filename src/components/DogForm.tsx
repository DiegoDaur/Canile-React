import { Loader2, Plus, Save } from "lucide-react";
import { useState, type ReactNode, type SubmitEvent } from "react";
import { Link } from "react-router";
import { FormError } from "../api/canile";
import { sizes, type DogInput, type Shelter, type Size } from "../data/canile";
import { cn } from "../utils/cn";
import Button from "./Button";

type DogFormProps = {
    defaultValues?: DogInput;
    shelters: Shelter[];
    onSubmit: (data: DogInput) => Promise<void>;
}


type FormValues = {
    name: string;
    breed: string;
    ageYears: string;
    size: Size;
    vaccinated: boolean;
    shelterId: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = {
    name: "",
    breed: "",
    ageYears: "",
    size: "media",
    vaccinated: false,
    shelterId: "",
};

function validate(values: FormValues): FormErrors {
    const errors: FormErrors = {};

    if (!values.name.trim()) {
        errors.name = 'Il nome è obbligatorio';
    }
    if (!values.breed.trim()) {
        errors.breed = 'La razza è obbligatoria';
    }

    if (!values.ageYears.trim()) {
        errors.ageYears = 'L\'età è obbligatoria';
    } else {
        const age = Number(values.ageYears);
        if (Number.isNaN(age)) {
            errors.ageYears = 'L\'età deve essere un numero';
        } else if (age < 0) {
            errors.ageYears = 'L\'età non può essere negativa';
        } else if (!Number.isInteger(age)) {
            errors.ageYears = 'L\'età deve essere un numero intero (0 se ha meno di un anno)';
        }
    }

    if (!values.shelterId) {
        errors.shelterId = 'Scegli un rifugio';
    }

    return errors;
}

function inputClass(error?: string) {
    return cn("bg-gray-200 rounded-full w-full py-2 px-4", error && "ring-2 ring-red-500");
}

type FieldProps = {
    label: string;
    error?: string;
    children: ReactNode;
}

const Field = ({ label, error, children }: FieldProps) => {
    return (
        <label className="flex flex-col gap-1">
            <span className="font-semibold text-sm px-4">{label}</span>
            {children}
            {error && <p className="text-red-500 text-xs px-4">{error}</p>}
        </label>
    )
}

const DogForm = ({ defaultValues, shelters, onSubmit }: DogFormProps) => {
    const [values, setValues] = useState<FormValues>(() => defaultValues
        ? { ...defaultValues, ageYears: String(defaultValues.ageYears) }
        : emptyValues
    );
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitError, setSubmitError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
        setValues(prev => ({ ...prev, [key]: value }));
        setErrors(prev => ({ ...prev, [key]: undefined }));
    }

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (isSubmitting) return;

        const newErrors = validate(values);
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        setIsSubmitting(true);
        setSubmitError("");
        try {
            await onSubmit({
                name: values.name.trim(),
                breed: values.breed.trim(),
                ageYears: Number(values.ageYears),
                size: values.size,
                vaccinated: values.vaccinated,
                shelterId: values.shelterId,
            });
        } catch (err) {
            setSubmitError(err instanceof FormError ? err.message : 'Non sono riuscito a salvare il cane. Riprova.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <Field label="Nome" error={errors.name}>
                <input
                    className={inputClass(errors.name)}
                    placeholder="Nome"
                    value={values.name}
                    onChange={e => setField('name', e.target.value)}
                />
            </Field>

            <Field label="Razza" error={errors.breed}>
                <input
                    className={inputClass(errors.breed)}
                    placeholder="Razza"
                    value={values.breed}
                    onChange={e => setField('breed', e.target.value)}
                />
            </Field>

            <Field label="Età (anni)" error={errors.ageYears}>
                <input
                    className={inputClass(errors.ageYears)}
                    placeholder="Età"
                    type="number"
                    value={values.ageYears}
                    onChange={e => setField('ageYears', e.target.value)}
                />
            </Field>

            <Field label="Taglia">
                <select
                    className={inputClass()}
                    value={values.size}
                    onChange={e => setField('size', e.target.value as Size)}
                >
                    {sizes.map(size => <option key={size} value={size}>{size}</option>)}
                </select>
            </Field>

            <label className="flex items-center gap-2 px-4">
                <input
                    type="checkbox"
                    className="size-5"
                    checked={values.vaccinated}
                    onChange={e => setField('vaccinated', e.target.checked)}
                />
                <span>Vaccinato</span>
            </label>

            <Field label="Rifugio" error={errors.shelterId}>
                <select
                    className={inputClass(errors.shelterId)}
                    value={values.shelterId}
                    onChange={e => setField('shelterId', e.target.value)}
                >
                    <option value="">Scegli un rifugio</option>
                    {shelters.map(shelter => (
                        <option key={shelter.id} value={shelter.id}>
                            {shelter.name} ({shelter.city})
                        </option>
                    ))}
                </select>
            </Field>

            {submitError && <p className="text-red-500" role="alert">{submitError}</p>}

            <div className="flex gap-4">
                <Button disabled={isSubmitting} className="w-fit">
                    {isSubmitting ? <Loader2 className="animate-spin" /> : defaultValues ? <Save /> : <Plus />}
                    {defaultValues ? 'Salva modifiche' : 'Aggiungi cane'}
                </Button>
                <Link to="/">
                    <Button type="button" variant="tertiary">Annulla</Button>
                </Link>
            </div>
        </form>
    )
}

export default DogForm
