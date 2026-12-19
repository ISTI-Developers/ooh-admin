import { Link } from "react-router-dom";

export default function WorkspaceError() {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6">
            <h1 className="text-xl font-semibold">
                Something went wrong
            </h1>

            <p className="text-muted-foreground">
                We couldn't display this page.
            </p>

            <Link to="/" className="underline">
                Back to dashboard
            </Link>
        </div>
    );
}