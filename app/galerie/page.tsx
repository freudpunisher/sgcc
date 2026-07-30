"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Image as ImageIcon,
  X,
  Loader2,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import Image from "next/image";
import { useLanguage } from "@/components/language-provider";

interface GalleryItem {
  id: string;
  title: string;
  image_url: string;
  date: string;
  category_id: string;
  subcategory_id: string | null;
  categories: { name: string } | null;
  subcategories: { name: string } | null;
}

interface Category {
  id: string;
  name: string;
  description: string | null;
}

interface Subcategory {
  id: string;
  name: string;
  category_id: string;
}

export default function GalleryPage() {
  const { t, lang } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [selectedSubcategoryId, setSelectedSubcategoryId] =
    useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);

      // Fetch categories
      const { data: cats, error: catError } = await supabase
        .from("categories")
        .select("*")
        .order("name");
      if (catError) throw catError;
      setCategories(cats || []);

      // Fetch subcategories
      const { data: subs, error: subError } = await supabase
        .from("subcategories")
        .select("*")
        .order("name");
      if (subError) throw subError;
      setSubcategories(subs || []);

      // Fetch gallery items with category and subcategory names
      const { data, error } = await supabase
        .from("gallery")
        .select(
          `
          *,
          categories ( name ),
          subcategories ( name )
        `,
        )
        .order("created_at", { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching gallery data:", error);
    } finally {
      setLoading(false);
    }
  }

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategoryId === "all" || item.category_id === selectedCategoryId;
    const matchesSubcategory =
      selectedSubcategoryId === "all" ||
      item.subcategory_id === selectedSubcategoryId;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSubcategory && matchesSearch;
  });

  // Get category name for display
  const getCategoryName = (item: GalleryItem) => {
    return item.categories?.name || item.category_id || "Uncategorized";
  };

  // Get subcategories for the selected category
  const filteredSubs = subcategories.filter(
    (s) => s.category_id === selectedCategoryId,
  );

  // Reset subcategory when category changes to "all"
  useEffect(() => {
    if (selectedCategoryId === "all") {
      setSelectedSubcategoryId("all");
    } else {
      // If the currently selected subcategory doesn't belong to the new category, reset
      const belongs = filteredSubs.some((s) => s.id === selectedSubcategoryId);
      if (!belongs && selectedSubcategoryId !== "all") {
        setSelectedSubcategoryId("all");
      }
    }
  }, [selectedCategoryId, filteredSubs, selectedSubcategoryId]);

  // Helper translation
  const allLabel = lang === "fr" ? "Tous" : "All";
  const allSubLabel = lang === "fr" ? "Toutes" : "All Subcategories";

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden text-primary-foreground">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/hero-2.jpg"
            alt="SGCC Gallery"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/20 hover:bg-accent/30 px-4 py-1.5 rounded-full transition-all">
              {t.gallery.badge}
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6">
              {t.gallery.title.split(" ")[0]}{" "}
              <span className="text-accent italic">
                {t.gallery.title.split(" ").slice(1).join(" ")}
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-primary-foreground/80 text-lg md:text-xl leading-relaxed">
              {t.gallery.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Controls */}
          <div className="flex flex-col gap-6 mb-12">
            {/* Top row: Category filter + Search */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="flex items-center gap-2 text-muted-foreground mr-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm font-medium">{t.events.filter}</span>
                </div>
                <Button
                  variant={selectedCategoryId === "all" ? "default" : "outline"}
                  onClick={() => setSelectedCategoryId("all")}
                  className={`capitalize rounded-full px-6 py-2 h-auto text-sm font-medium transition-all duration-300 ${
                    selectedCategoryId === "all"
                      ? "shadow-lg shadow-primary/20 bg-primary text-primary-foreground"
                      : "hover:bg-primary/5 hover:border-primary/50"
                  }`}
                >
                  {allLabel}
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={
                      selectedCategoryId === cat.id ? "default" : "outline"
                    }
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`capitalize rounded-full px-6 py-2 h-auto text-sm font-medium transition-all duration-300 ${
                      selectedCategoryId === cat.id
                        ? "shadow-lg shadow-primary/20 bg-primary text-primary-foreground"
                        : "hover:bg-primary/5 hover:border-primary/50"
                    }`}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>

              <div className="relative w-full md:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder={t.gallery.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 rounded-full border-border/50 bg-secondary/20 focus:bg-background transition-all"
                />
              </div>
            </div>

            {/* Bottom row: Subcategory filter (only when a category is selected) */}
            {selectedCategoryId !== "all" && filteredSubs.length > 0 && (
              <div className="flex justify-center md:justify-start">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground font-medium">
                    {lang === "fr" ? "Sous-catégorie :" : "Subcategory:"}
                  </span>
                  <Select
                    value={selectedSubcategoryId}
                    onValueChange={setSelectedSubcategoryId}
                  >
                    <SelectTrigger className="w-[180px] rounded-full border-border/50 bg-secondary/20">
                      <SelectValue placeholder={allSubLabel} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{allSubLabel}</SelectItem>
                      {filteredSubs.map((sub) => (
                        <SelectItem key={sub.id} value={sub.id}>
                          {sub.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-40">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground animate-pulse font-medium">
                {t.gallery.developing}
              </p>
            </div>
          ) : filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group relative aspect-square rounded-3xl overflow-hidden bg-secondary border border-border cursor-pointer shadow-sm hover:shadow-xl transition-all"
                    onClick={() => setSelectedImage(item)}
                  >
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 p-6 flex flex-col justify-end">
                      <div className="flex flex-wrap gap-1 mb-1">
                        <Badge className="w-fit bg-accent text-accent-foreground border-none py-0.5 px-2 text-[10px] uppercase font-bold tracking-widest">
                          {getCategoryName(item)}
                        </Badge>
                        {item.subcategories?.name && (
                          <Badge
                            variant="outline"
                            className="w-fit border-white/30 text-white text-[10px] py-0.5 px-2"
                          >
                            {item.subcategories.name}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-white font-bold text-lg leading-tight mb-1">
                        {item.title}
                      </h3>
                      {item.date && (
                        <div className="flex items-center gap-1.5 text-white/60 text-xs">
                          <Calendar className="w-3 h-3" />
                          <span>{item.date}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-40 bg-secondary/10 rounded-3xl border border-dashed border-border overflow-hidden relative">
              <div className="absolute inset-0 opacity-5">
                <ImageIcon className="w-full h-full" />
              </div>
              <div className="relative z-10">
                <ImageIcon className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                  {t.gallery.noMoments}
                </h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  {searchQuery ||
                  selectedCategoryId !== "all" ||
                  selectedSubcategoryId !== "all"
                    ? lang === "fr"
                      ? "Essayez d'ajuster vos filtres pour trouver ce que vous cherchez."
                      : "Try adjusting your filters to find what you're looking for."
                    : lang === "fr"
                      ? "Nous n'avons pas encore téléchargé de photos dans cette catégorie."
                      : "We haven't uploaded any photos to this category yet."}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10 z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="flex flex-col items-center w-full max-w-6xl"
            >
              <div className="relative w-full aspect-[4/3] md:aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black/50">
                <Image
                  src={selectedImage.image_url}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="w-full mt-4 bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-white">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <Badge className="bg-accent text-accent-foreground border-none font-bold">
                    {getCategoryName(selectedImage)}
                  </Badge>
                  {selectedImage.subcategories?.name && (
                    <Badge
                      variant="outline"
                      className="border-white/30 text-white"
                    >
                      {selectedImage.subcategories.name}
                    </Badge>
                  )}
                  {selectedImage.date && (
                    <span className="text-white/60 text-sm flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {selectedImage.date}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold">
                  {selectedImage.title}
                </h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
