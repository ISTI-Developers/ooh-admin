import { type ReactNode } from 'react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog'

interface AlertButtonProps {
    label?: string;
    onClick?: () => void;
    variant?: "ghost" | "default" | "outline" | "destructive"
}
interface AlertProps {
    children: ReactNode;
    title: string;
    description: string;
    asChild?: boolean;
    cancel?: AlertButtonProps;
    action?: AlertButtonProps;
}

const defaultCancel: AlertButtonProps = {
    variant: "ghost",
    label: "Cancel",
}

const defaultAction: AlertButtonProps = {
    variant: "default",
    label: "Proceed",
}
function Alert({ title, description, asChild, cancel = defaultCancel, action = defaultAction, children }: AlertProps) {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild={asChild}>
                {children}
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>{description}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => cancel.onClick?.()} variant={cancel.variant}>{cancel.label}</AlertDialogCancel>
                    <AlertDialogAction onClick={() => action.onClick?.()} variant={action.variant}>{action.label}</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default Alert