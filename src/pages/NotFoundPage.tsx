import { useEffect } from "react"
import NotFound from "../components/NotFound"

const NotFoundPage = () => {
    useEffect(() => {
        document.title = "Pagina non trovata | Canile"
    }, [])

    return <NotFound title="Pagina non trovata" text="L'indirizzo che hai scritto non esiste." />
}

export default NotFoundPage
