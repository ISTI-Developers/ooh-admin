import { AnimatePresence, motion } from "framer-motion"
import { Loader2Icon } from "lucide-react"

function ScreenLoader({ isProcessing, processingMessage = "Processing, please wait..." }: { isProcessing: boolean, processingMessage?: string }) {
    return (
        <AnimatePresence>
            {isProcessing && (
                <motion.div
                    className="fixed inset-0 z-10 flex cursor-progress flex-col items-center justify-center bg-foreground/10 backdrop-blur-[2px]"
                    onContextMenu={(e) => e.preventDefault()}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: 0.2,
                        ease: "easeOut",
                    }}
                >
                    <motion.div
                        className="flex flex-col items-center gap-2"
                        initial={{
                            opacity: 0,
                            scale: 0.9,
                            y: 10,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.9,
                            y: 10,
                        }}
                        transition={{
                            duration: 0.2,
                            ease: "easeOut",
                        }}
                    >
                        <Loader2Icon
                            size={48}
                            strokeWidth={2}
                            className="animate-spin text-primary"
                        />

                        <p className="font-semibold text-primary animate-pulse">
                            {processingMessage}
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default ScreenLoader