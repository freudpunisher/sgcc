"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"
import {
    Loader2,
    Upload,
    X,
    Check,
    Image as ImageIcon,
    Type,
    Tag,
    Calendar
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const gallerySchema = z.object({
    title: z.string().min(2, "Title is too short"),
    category: z.string().min(1, "Please select a category"),
    date: z.string().optional(),
    image_url: z.string().min(1, "Please upload an image"),
})

type GalleryFormValues = z.infer<typeof gallerySchema>

interface GalleryFormProps {
    item?: any
    onSuccess: () => void
    onClose: () => void
}

export function GalleryForm({ item, onSuccess, onClose }: GalleryFormProps) {
    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)

    const form = useForm<GalleryFormValues>({
        resolver: zodResolver(gallerySchema),
        defaultValues: {
            title: item?.title || "",
            category: item?.category || "community",
            date: item?.date || "",
            image_url: item?.image_url || "",
        },
    })

    async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return

        try {
            setUploading(true)
            const fileName = `${Math.random()}.${file.name.split(".").pop()}`
            const filePath = `gallery/${fileName}`

            const { error: uploadError } = await supabase.storage
                .from("event-images") // Using the same bucket for now, or create a new one
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from("event-images")
                .getPublicUrl(filePath)

            form.setValue("image_url", publicUrl)
            toast.success("Image uploaded successfully")
        } catch (error: any) {
            console.error("Upload error:", error)
            toast.error(error.message || "Failed to upload image")
        } finally {
            setUploading(false)
        }
    }

    async function onSubmit(values: GalleryFormValues) {
        try {
            setLoading(true)

            if (item?.id) {
                const { error } = await supabase
                    .from("gallery")
                    .update(values)
                    .eq("id", item.id)
                if (error) throw error
                toast.success("Moment updated successfully")
            } else {
                const { error } = await supabase
                    .from("gallery")
                    .insert([values])
                if (error) throw error
                toast.success("Moment added to gallery")
            }

            onSuccess()
            onClose()
        } catch (error: any) {
            console.error("Gallery error:", error)
            toast.error(error.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <DialogContent className="sm:max-w-[500px] rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
            <div className="bg-primary/5 p-6 border-b border-border">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-serif font-bold flex items-center gap-2">
                        <ImageIcon className="w-6 h-6 text-primary" />
                        {item ? "Edit Moment" : "Add to Gallery"}
                    </DialogTitle>
                </DialogHeader>
            </div>

            <div className="p-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        {/* Image Upload Area */}
                        <div className="space-y-4">
                            <FormLabel>Gallery Photo</FormLabel>
                            <div className="relative aspect-video rounded-3xl border-2 border-dashed border-border flex items-center justify-center overflow-hidden bg-secondary/20 group hover:border-primary/50 transition-all">
                                {form.watch("image_url") ? (
                                    <>
                                        <img
                                            src={form.watch("image_url")}
                                            alt="Preview"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => form.setValue("image_url", "")}
                                                className="rounded-full"
                                            >
                                                <X className="w-4 h-4 mr-2" /> Remove
                                            </Button>
                                        </div>
                                    </>
                                ) : (
                                    <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-primary/5 transition-colors">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                                            {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Upload className="w-6 h-6" />}
                                        </div>
                                        <span className="text-sm font-medium">Click to upload photo</span>
                                        <span className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF (Max 5MB)</span>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                                    </label>
                                )}
                            </div>
                            {form.formState.errors.image_url && (
                                <p className="text-sm font-medium text-destructive mt-2">Please upload an image</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Image Title / Caption</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input placeholder="E.g. Sunday Worship at SGCC" {...field} className="pl-10 rounded-xl" />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="category"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Category</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger className="rounded-xl">
                                                        <SelectValue placeholder="Select category" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className="rounded-xl">
                                                    <SelectItem value="worship">Worship</SelectItem>
                                                    <SelectItem value="evangelization">Evangelization</SelectItem>
                                                    <SelectItem value="community">Community</SelectItem>
                                                    <SelectItem value="youth">Youth</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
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
                                            <FormLabel>Event Date (Optional)</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                    <Input placeholder="October 2023" {...field} className="pl-10 rounded-xl" />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-border">
                            <Button type="button" variant="outline" onClick={onClose} className="rounded-xl">
                                Cancel
                            </Button>
                            <Button type="submit" disabled={loading || uploading} className="rounded-xl px-8 shadow-lg shadow-primary/20">
                                {loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                                ) : (
                                    <Check className="w-4 h-4 mr-2" />
                                )}
                                {item ? "Update Moment" : "Publish to Gallery"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
        </DialogContent>
    )
}
