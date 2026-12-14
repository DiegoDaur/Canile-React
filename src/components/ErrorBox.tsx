import { RotateCw, TriangleAlert } from "lucide-react";
import Button from "./Button";

type ErrorBoxProps = {
    message: string;
    onRetry: () => void;
}

const ErrorBox = ({ message, onRetry }: ErrorBoxProps) => {
    return (
        <div className="flex flex-col items-center gap-4 py-12 text-center" role="alert">
            <TriangleAlert className="text-red-500 size-10" />
            <p>{message}</p>
            <Button type="button" variant="secondary" onClick={onRetry}>
                <RotateCw /> Riprova
            </Button>
        </div>
    )
}

export default ErrorBox
