"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormDescription,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"
import { Loader2, Upload, X, CheckCircle2 } from "lucide-react"
import Image from "next/image"

const eventSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    date: z.string().min(1, "Date is required"),
    time: z.string().min(1, "Time is required"),
    location: z.string().min(1, "Location is required"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    category: z.enum(["prayer", "worship", "evangelization", "community"]),
    featured: z.boolean().default(false),
    image_url: z.string().optional(),
    streaming_url: z.string().url("Please enter a valid URL").or(z.string().length(0)).optional(),
})

type EventFormValues = z.infer<typeof eventSchema>

interface EventFormProps {
    event?: any
    onSuccess: () => void
    onClose: () => void
}

export function EventForm({ event, onSuccess, onClose }: EventFormProps) {
    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<string | null>(event?.image_url || null)

    const form = useForm<EventFormValues>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            title: event?.title || "",
            date: event?.date || "",
            time: event?.time || "",
            location: event?.location || "",
            description: event?.description || "",
            category: event?.category || "community",
            featured: event?.featured || false,
            image_url: event?.image_url || "",
            streaming_url: event?.streaming_url || "",
        },
    })

    async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return

        try {
            setUploading(true)
            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random()}.${fileExt}`
            const filePath = `event-images/${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('event-images')
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('event-images')
                .getPublicUrl(filePath)

            setPreviewUrl(publicUrl)
            form.setValue("image_url", publicUrl)
            toast.success("Image uploaded successfully")
        } catch (error) {
            console.error("Error uploading image:", error)
            toast.error("Failed to upload image")
        } finally {
            setUploading(false)
        }
    }

    async function onSubmit(values: EventFormValues) {
        try {
            setLoading(true)

            if (event?.id) {
                // Update
                const { error } = await supabase
                    .from("events")
                    .update(values)
                    .eq("id", event.id)

                if (error) throw error
                toast.success("Event updated successfully")
            } else {
                // Create
                const { error } = await supabase
                    .from("events")
                    .insert([values])

                if (error) throw error
                toast.success("Event created successfully")
            }

            onSuccess()
            onClose()
        } catch (error) {
            console.error("Error saving event:", error)
            toast.error("Failed to save event")
        } finally {
            setLoading(false)
        }
    }

    return (
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl">
            <DialogHeader>
                <DialogTitle className="font-serif text-2xl font-bold">
                    {event ? "Edit Event" : "Create New Event"}
                </DialogTitle>
            </DialogHeader>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
                    <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Event Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Youth Conference" {...field} className="rounded-xl" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger className="rounded-xl capitalize">
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="prayer">Prayer</SelectItem>
                                            <SelectItem value="worship">Worship</SelectItem>
                                            <SelectItem value="evangelization">Evangelization</SelectItem>
                                            <SelectItem value="community">Community</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Date</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., April 20, 2026" {...field} className="rounded-xl" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="time"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Time</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 9:00 AM - 2:00 PM" {...field} className="rounded-xl" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Location</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Main Sanctuary" {...field} className="rounded-xl" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="streaming_url"
                            render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Streaming Link (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., https://youtube.com/live/..." {...field} className="rounded-xl" />
                                    </FormControl>
                                    <FormDescription className="text-xs">
                                        Members will see a "Watch Live" button if this link is provided.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Enter a brief description of the event..."
                                            className="rounded-xl min-h-[100px]"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="md:col-span-2 space-y-4">
                            <FormLabel>Event Image</FormLabel>
                            <div className="flex flex-col md:flex-row gap-4 items-start">
                                <div className="relative w-full md:w-48 h-32 rounded-2xl border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-secondary/20">
                                    {previewUrl ? (
                                        <>
                                            <Image src={previewUrl} alt="Preview" fill className="object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setPreviewUrl(null)
                                                    form.setValue("image_url", "")
                                                }}
                                                className="absolute top-2 right-2 p-1 bg-background/80 rounded-full hover:bg-destructive hover:text-white transition-all shadow-md"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </>
                                    ) : (
                                        <div className="text-center p-4">
                                            {uploading ? (
                                                <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
                                            ) : (
                                                <>
                                                    <Upload className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                                                    <p className="text-xs text-muted-foreground">Click to upload image</p>
                                                </>
                                            )}
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        disabled={uploading}
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                    />
                                </div>
                                <div className="flex-1 space-y-2">
                                    <p className="text-sm text-muted-foreground">
                                        Recommended: 1200x800px or similar ratio. Images are stored securely in Supabase.
                                    </p>
                                    {previewUrl && (
                                        <div className="flex items-center gap-2 text-primary font-medium text-sm">
                                            <CheckCircle2 className="w-4 h-4" />
                                            <span>Image ready</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <FormField
                            control={form.control}
                            name="featured"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-2xl border border-border p-4 bg-secondary/5 mt-4">
                                    <FormControl>
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel className="font-bold">Featured Event</FormLabel>
                                        <p className="text-xs text-muted-foreground">
                                            Featured events appear prominently at the top of the events page.
                                        </p>
                                    </div>
                                </FormItem>
                            )}
                        />
                    </div>

                    <DialogFooter className="pt-6 gap-2 border-t">
                        <Button type="button" variant="outline" onClick={onClose} className="rounded-xl px-8">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading || uploading} className="rounded-xl px-8 min-w-[120px]">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : event ? "Update Event" : "Create Event"}
                        </Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
    )
}
