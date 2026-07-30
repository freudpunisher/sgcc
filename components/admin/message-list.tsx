"use client"

import { useState, useEffect } from "react"
import {
    Mail,
    Search,
    Trash2,
    Eye,
    Clock,
    User,
    MessageSquare,
    ChevronRight,
    Loader2,
    CheckCircle2,
    X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface Message {
    id: string
    first_name: string
    last_name: string
    email: string
    phone: string
    subject: string
    message: string
    is_read: boolean
    created_at: string
}

export function MessageList() {
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
    const [isViewOpen, setIsViewOpen] = useState(false)

    useEffect(() => {
        fetchMessages()
    }, [])

    async function fetchMessages() {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from("messages")
                .select("*")
                .order("created_at", { ascending: false })

            if (error) throw error
            setMessages(data || [])
        } catch (error) {
            console.error("Error fetching messages:", error)
            toast.error("Failed to load messages")
        } finally {
            setLoading(false)
        }
    }

    async function handleMarkAsRead(id: string) {
        try {
            const { error } = await supabase
                .from("messages")
                .update({ is_read: true })
                .eq("id", id)

            if (error) throw error
            setMessages(messages.map(m => m.id === id ? { ...m, is_read: true } : m))
        } catch (error) {
            console.error("Error marking as read:", error)
        }
    }

    async function handleDelete(id: string) {
        if (!confirm("Are you sure you want to delete this message?")) return

        try {
            const { error } = await supabase
                .from("messages")
                .delete()
                .eq("id", id)

            if (error) throw error
            setMessages(messages.filter(m => m.id !== id))
            toast.success("Message deleted")
        } catch (error) {
            console.error("Error deleting message:", error)
            toast.error("Failed to delete message")
        }
    }

    const filteredMessages = messages.filter(m =>
        `${m.first_name} ${m.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.email.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const unreadCount = messages.filter(m => !m.is_read).length

    return (
        <div className="space-y-6">
            {/* Header with Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm">
                <div>
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                        <Mail className="w-6 h-6 text-primary" />
                        Inquiries Inbox
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        Manage messages from your congregation and visitors
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                        <Badge className="bg-accent text-accent-foreground px-3 py-1">
                            {unreadCount} New Messages
                        </Badge>
                    )}
                    <Button variant="outline" size="sm" onClick={fetchMessages} className="rounded-xl">
                        Refresh
                    </Button>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="relative group max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                    placeholder="Search by name, email or subject..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 rounded-xl bg-card border-border/50 focus:bg-background h-12"
                />
            </div>

            {/* Messages List */}
            <div className="space-y-3">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
                        <Loader2 className="w-10 h-10 animate-spin text-primary mb-3" />
                        <p className="text-sm font-medium">Checking for new messages...</p>
                    </div>
                ) : filteredMessages.length > 0 ? (
                    filteredMessages.map((msg) => (
                        <div
                            key={msg.id}
                            onClick={() => {
                                setSelectedMessage(msg)
                                setIsViewOpen(true)
                                if (!msg.is_read) handleMarkAsRead(msg.id)
                            }}
                            className={cn(
                                "group cursor-pointer p-4 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-4",
                                msg.is_read
                                    ? "bg-card/50 border-border/50 grayscale-[0.5] opacity-80 hover:opacity-100 hover:grayscale-0"
                                    : "bg-card border-primary/20 border-l-4 border-l-primary shadow-sm shadow-primary/5"
                            )}
                        >
                            <div className={cn(
                                "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform",
                                msg.is_read ? "bg-secondary text-muted-foreground" : "bg-primary/10 text-primary"
                            )}>
                                <User className="w-5 h-5" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className={cn(
                                        "font-bold truncate",
                                        msg.is_read ? "text-foreground/70" : "text-foreground"
                                    )}>
                                        {msg.first_name} {msg.last_name}
                                    </h4>
                                    {!msg.is_read && <Badge className="h-4 px-1.5 text-[8px] bg-primary">NEW</Badge>}
                                </div>
                                <h5 className="text-xs font-semibold text-primary truncate mb-1 uppercase tracking-wider">
                                    {msg.subject}
                                </h5>
                                <p className="text-xs text-muted-foreground truncate italic">
                                    "{msg.message}"
                                </p>
                            </div>

                            <div className="text-right hidden sm:block px-4">
                                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mb-1 justify-end">
                                    <Clock className="w-3 h-3" />
                                    {new Date(msg.created_at).toLocaleDateString()}
                                </div>
                                <p className="text-[10px] font-medium text-muted-foreground lowercase truncate max-w-[150px]">
                                    {msg.email}
                                </p>
                            </div>

                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="rounded-full hover:bg-destructive/10 hover:text-destructive"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleDelete(msg.id)
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-secondary/5 rounded-3xl border border-dashed border-border opacity-50">
                        <Mail className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-lg font-bold">No messages found</h3>
                        <p className="text-sm text-muted-foreground">When someone contacts you, their inquiry will appear here.</p>
                    </div>
                )}
            </div>

            {/* View Modal */}
            <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
                <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden rounded-3xl border-none shadow-2xl">
                    {selectedMessage && (
                        <div className="flex flex-col">
                            <div className="bg-primary p-8 text-primary-foreground relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                                <div className="relative z-10 flex items-start justify-between">
                                    <div className="space-y-4 flex-1">
                                        <Badge className="bg-white/20 text-white border-none hover:bg-white/30">
                                            Message Inquiry
                                        </Badge>
                                        <div>
                                            <h4 className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Subject</h4>
                                            <DialogTitle className="text-2xl font-serif font-bold">
                                                {selectedMessage.subject}
                                            </DialogTitle>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-white hover:bg-white/20 rounded-full"
                                        onClick={() => setIsViewOpen(false)}
                                    >
                                        <X className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>

                            <div className="p-8 space-y-8 bg-background">
                                {/* Contact Profile Card */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Contact</p>
                                            <p className="text-sm font-bold truncate">{selectedMessage.first_name} {selectedMessage.last_name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Email</p>
                                            <p className="text-xs font-bold truncate text-primary hover:underline cursor-pointer">{selectedMessage.email}</p>
                                        </div>
                                    </div>
                                    {selectedMessage.phone && (
                                        <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Phone</p>
                                                <p className="text-sm font-bold">{selectedMessage.phone}</p>
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Received On</p>
                                            <p className="text-sm font-bold">{new Date(selectedMessage.created_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Message Content */}
                                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 flex gap-4">
                                    <MessageSquare className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                                    <div className="flex-1">
                                        <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap italic">
                                            "{selectedMessage.message}"
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Button asChild className="flex-1 rounded-2xl h-12 bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
                                        <a href={`mailto:${selectedMessage.email}`} className="gap-2">
                                            <Mail className="w-4 h-4 ml-2" />
                                            Reply via Email
                                        </a>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex-1 rounded-2xl h-12 border-2 hover:bg-secondary transition-all gap-2"
                                        onClick={() => handleMarkAsRead(selectedMessage.id)}
                                        disabled={selectedMessage.is_read}
                                    >
                                        <CheckCircle2 className="w-4 h-4" />
                                        {selectedMessage.is_read ? "Already Read" : "Mark as Read"}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
