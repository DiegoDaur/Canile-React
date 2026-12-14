import { Loader2 } from "lucide-react";

type LoadingProps = {
    text?: string;
}

const Loading = ({ text = 'Caricamento...' }: LoadingProps) => {
    return (
        <div className="flex items-center justify-center gap-2 py-12 opacity-60" role="status">
            <Loader2 className="animate-spin" />
            <p>{text}</p>
        </div>
    )
}

export default Loading
