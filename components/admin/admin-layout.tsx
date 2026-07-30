"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Calendar,
    LayoutDashboard,
    LogOut,
    Bell,
    Mail,
    Search,
    Menu,
    X,
    Church,
    ChevronRight,
    Image as ImageIcon
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"

interface AdminLayoutProps {
    children: React.ReactNode
    onLogout: () => void
    activeTab: string
    onTabChange: (tab: string) => void
}

const navItems = [
    { icon: LayoutDashboard, label: "Overview", id: "overview" },
    { icon: Calendar, label: "Events", id: "events" },
    { icon: ImageIcon, label: "Gallery", id: "gallery" },
    { icon: Mail, label: "Messages", id: "messages" },
]

export function AdminLayout({ children, onLogout, activeTab, onTabChange }: AdminLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    async function handleLogout() {
        try {
            const { error } = await supabase.auth.signOut()
            if (error) throw error
            toast.success("Successfully logged out")
            onLogout()
        } catch (error) {
            console.error("Logout error:", error)
            toast.error("Error signing out")
        }
    }

    return (
        <div className="flex h-screen bg-secondary/10 overflow-hidden">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 lg:static lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo Section */}
                    <div className="h-16 flex items-center px-6 border-b border-border bg-primary/5">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                                <Church className="w-5 h-5" />
                            </div>
                            <span className="font-serif font-bold text-lg">SGCC Admin</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="ml-auto lg:hidden"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* Navigation Items */}
                    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onTabChange(item.id)
                                    setIsSidebarOpen(false)
                                }}
                                className={`
                  w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group
                  ${activeTab === item.id
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                        : "text-muted-foreground hover:bg-secondary/20 hover:text-foreground"
                                    }
                `}
                            >
                                <item.icon className={`w-4 h-4 ${activeTab === item.id ? "" : "group-hover:scale-110 transition-transform"}`} />
                                {item.label}
                                {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                            </button>
                        ))}
                    </nav>

                    {/* Bottom Actions */}
                    <div className="p-4 border-t border-border bg-secondary/5">
                        <Button
                            variant="ghost"
                            className="w-full justify-start gap-3 rounded-xl text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={handleLogout}
                        >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-border bg-background/50 backdrop-blur-md z-30">
                    <div className="flex items-center gap-4 flex-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        <div className="relative max-w-md w-full hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Search portal..."
                                className="pl-10 rounded-xl bg-secondary/20 border-border/50 focus:bg-background transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <Button variant="ghost" size="icon" className="text-muted-foreground rounded-full relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background" />
                        </Button>

                        <div className="h-8 w-px bg-border mx-2" />

                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold">Admin Team</p>
                                <p className="text-xs text-muted-foreground">Super Administrator</p>
                            </div>
                            <Avatar className="h-9 w-9 border-2 border-primary/20 p-0.5">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">AD</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}
