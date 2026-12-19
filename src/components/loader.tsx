import { cn } from "cn";
import { motion, useReducedMotion } from "framer-motion";

interface LoaderProps {
    className?: string;
}

function Loader({ className }: LoaderProps) {
    const reduceMotion = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className={cn("relative isolate overflow-hidden bg-muted", className)}
        >
            {!reduceMotion && (
                <motion.div
                    className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-foreground/10 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 0.3,
                    }}
                />
            )}
        </div>
    );
}

export default Loader;
