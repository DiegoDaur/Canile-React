import { Link } from "react-router";
import Button from "./Button";

type NotFoundProps = {
    title: string;
    text: string;
}

const NotFound = ({ title, text }: NotFoundProps) => {
    return (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
            <h1 className="font-bold text-4xl">{title}</h1>
            <p className="opacity-70">{text}</p>
            <Link to="/">
                <Button>Torna alla lista</Button>
            </Link>
        </div>
    )
}

export default NotFound
