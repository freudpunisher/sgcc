"use client";

import { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2, Upload, X, Image as ImageIcon } from "lucide-react";

interface GalleryFormProps {
  item?: any;
  onSuccess: () => void;
  onClose: () => void;
}

export function GalleryForm({ item, onSuccess, onClose }: GalleryFormProps) {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [filteredSubs, setFilteredSubs] = useState<any[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm({
    defaultValues: {
      title: item?.title || "",
      category_id: item?.category_id || "",
      subcategory_id: item?.subcategory_id || "",
      date: item?.date || "",
    },
  });

  // Fetch categories and subcategories
  useEffect(() => {
    const fetchData = async () => {
      const { data: cats } = await supabase
        .from("categories")
        .select("*")
        .order("name");
      const { data: subs } = await supabase
        .from("subcategories")
        .select("*")
        .order("name");
      setCategories(cats || []);
      setSubcategories(subs || []);
      if (item?.category_id) {
        setSelectedCategoryId(item.category_id);
        setFilteredSubs(
          subs?.filter((s) => s.category_id === item.category_id) || [],
        );
      }
    };
    fetchData();
  }, [item]);

  // Watch category selection to filter subcategories
  const watchCategory = form.watch("category_id");
  useEffect(() => {
    setSelectedCategoryId(watchCategory);
    if (watchCategory) {
      const filtered = subcategories.filter(
        (s) => s.category_id === watchCategory,
      );
      setFilteredSubs(filtered);
      const currentSub = form.getValues("subcategory_id");
      if (currentSub && !filtered.some((s) => s.id === currentSub)) {
        form.setValue("subcategory_id", "");
      }
    } else {
      setFilteredSubs([]);
      form.setValue("subcategory_id", "");
    }
  }, [watchCategory, subcategories, form]);

  // ---- Drag & Drop handlers ----
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      // Filter only image files
      const imageFiles = fileArray.filter((file) =>
        file.type.startsWith("image/"),
      );
      if (imageFiles.length === 0) {
        toast.error("Please drop image files only");
        return;
      }
      setSelectedFiles((prev) => [...prev, ...imageFiles]);
    }
  };

  // Handle file selection via click
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setSelectedFiles((prev) => [...prev, ...fileArray]);
    }
    // Reset input so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Upload files and create gallery entries
  const onSubmit = async (values: any) => {
    if (selectedFiles.length === 0 && !item) {
      toast.error("Please select at least one image");
      return;
    }

    setLoading(true);
    setUploadingFiles(true);

    try {
      if (item) {
        const payload = {
          title: values.title,
          category_id: values.category_id,
          subcategory_id: values.subcategory_id || null,
          date: values.date || null,
        };
        const { error } = await supabase
          .from("gallery")
          .update(payload)
          .eq("id", item.id);
        if (error) throw error;
        toast.success("Image updated");
        onSuccess();
        onClose();
        return;
      }

      // --- Bulk upload ---
      const uploadPromises = selectedFiles.map(async (file) => {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `gallery/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("event-images")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("event-images").getPublicUrl(filePath);

        return {
          title: values.title || file.name.split(".")[0],
          image_url: publicUrl,
          category_id: values.category_id,
          subcategory_id: values.subcategory_id || null,
          date: values.date || null,
        };
      });

      const galleryItems = await Promise.all(uploadPromises);

      const { error: insertError } = await supabase
        .from("gallery")
        .insert(galleryItems);

      if (insertError) throw insertError;

      toast.success(`${galleryItems.length} images added to gallery`);
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Gallery error:", error);
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
      setUploadingFiles(false);
    }
  };

  return (
    <DialogContent className="sm:max-w-lg rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
      <div className="bg-primary/5 p-6 border-b border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-bold flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-primary" />
            {item ? "Edit Image" : "Add Images to Gallery"}
          </DialogTitle>
        </DialogHeader>
      </div>

      <div className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {!item && (
              <div className="space-y-4">
                <FormLabel>Select Images</FormLabel>
                <div
                  className={`relative aspect-video rounded-3xl border-2 border-dashed flex items-center justify-center overflow-hidden transition-all ${
                    isDragging
                      ? "border-primary bg-primary/10 scale-[1.02]"
                      : "border-border bg-secondary/20 hover:border-primary/50"
                  }`}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  {selectedFiles.length > 0 ? (
                    <div className="w-full h-full relative">
                      <div className="grid grid-cols-3 gap-1 p-1 h-full">
                        {selectedFiles.slice(0, 6).map((file, idx) => (
                          <div
                            key={idx}
                            className="relative rounded-lg overflow-hidden"
                          >
                            <img
                              src={URL.createObjectURL(file)}
                              alt={`Preview ${idx}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeFile(idx)}
                              className="absolute top-1 right-1 bg-black/60 rounded-full p-0.5 hover:bg-red-600 transition-colors"
                            >
                              <X className="w-4 h-4 text-white" />
                            </button>
                          </div>
                        ))}
                        {selectedFiles.length > 6 && (
                          <div className="flex items-center justify-center bg-black/30 rounded-lg text-white text-xs font-bold">
                            +{selectedFiles.length - 6} more
                          </div>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="cursor-pointer bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium hover:bg-white/30 transition-colors">
                          Change Selection
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label
                      className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-primary/5 transition-colors"
                      onDragEnter={handleDragEnter}
                      onDragLeave={handleDragLeave}
                      onDragOver={handleDragOver}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                        {uploadingFiles ? (
                          <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                          <Upload className="w-6 h-6" />
                        )}
                      </div>
                      <span className="text-sm font-medium">
                        Click or drag & drop to upload multiple photos
                      </span>
                      <span className="text-xs text-muted-foreground mt-1">
                        PNG, JPG, GIF (Max 5MB each)
                      </span>
                      <input
                        type="file"
                        className="hidden"
                        multiple
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        disabled={uploadingFiles}
                      />
                    </label>
                  )}
                </div>
                {isDragging && (
                  <p className="text-sm text-primary font-medium text-center animate-pulse">
                    Drop your images here 📸
                  </p>
                )}
                {selectedFiles.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    {selectedFiles.length} image(s) selected
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {item ? "Image Title" : "Base Title (optional)"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={
                          item
                            ? "Image title..."
                            : "Leave blank to use filenames"
                        }
                        {...field}
                        className="rounded-xl"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="category_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="rounded-xl">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subcategory_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subcategory (optional)</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={!selectedCategoryId}
                      >
                        <FormControl>
                          <SelectTrigger className="rounded-xl">
                            <SelectValue
                              placeholder={
                                selectedCategoryId
                                  ? "Select a subcategory"
                                  : "Select a category first"
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {filteredSubs.map((sub) => (
                            <SelectItem key={sub.id} value={sub.id}>
                              {sub.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date (optional)</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} className="rounded-xl" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="rounded-xl"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || uploadingFiles}
                className="rounded-xl px-8 shadow-lg shadow-primary/20"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Upload className="w-4 h-4 mr-2" />
                )}
                {item
                  ? "Update Image"
                  : selectedFiles.length > 0
                    ? `Upload ${selectedFiles.length} Image(s)`
                    : "Add Image"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </DialogContent>
  );
}
