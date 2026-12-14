import type { ComponentProps, ReactNode } from "react";
import { cn } from "../utils/cn";

type ButtonProps = ComponentProps<'button'> & {
    children: ReactNode;
    variant?: 'primary' | 'danger' | 'secondary' | 'tertiary';
    onlyIcon?: boolean;
}

const Button = ({ variant = 'primary', onlyIcon, ...props }: ButtonProps) => {

    return (
        <button
            {...props}
            className={cn(
                "h-12 enabled:cursor-pointer rounded-full disabled:opacity-50 disabled:cursor-not-allowed flex gap-2 items-center justify-center",
                onlyIcon ? 'aspect-square' : 'px-8',
                {
                    "bg-blue-500 text-white": variant === 'primary',
                    "bg-red-500 text-white": variant === 'danger',
                    "bg-gray-200": variant === 'secondary',
                    "border border-gray-200": variant === 'tertiary',
                },
                props.className,
            )}
        >
        </button>
    )
}

export default Button
