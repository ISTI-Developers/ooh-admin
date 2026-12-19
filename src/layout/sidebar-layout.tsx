import { SidebarProvider } from "@/components/ui/sidebar"
import SidebarApp from "./sidebar-app"
import type { ReactNode } from "react"
import Navbar from "./navbar"

function SidebarLayout({ children }: { children: ReactNode }) {
  const defaultOpen = localStorage.getItem("sidebar_state") === "true"
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SidebarApp />
      <div className="flex h-svh min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="min-h-0  min-w-0 flex-1 bg-muted">
          {children}
        </main>
      </div>
    </SidebarProvider>
  )
}

export default SidebarLayout