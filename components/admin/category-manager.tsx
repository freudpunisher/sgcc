"use client";

import { useState, useEffect } from "react";
import {
  FolderOpen,
  FolderTree,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export function CategoryManager() {
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );

  // New category form
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  // New subcategory form
  const [newSubName, setNewSubName] = useState("");
  const [newSubDesc, setNewSubDesc] = useState("");

  // Editing state
  const [editingCat, setEditingCat] = useState<any>(null);
  const [editingSub, setEditingSub] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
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
      // Auto-select first category if none selected
      if (cats && cats.length > 0 && !selectedCategoryId) {
        setSelectedCategoryId(cats[0].id);
      }
    } catch (error) {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  // ---- Category CRUD ----
  async function addCategory() {
    if (!newCatName.trim()) return toast.error("Category name required");
    try {
      const { data, error } = await supabase
        .from("categories")
        .insert({
          name: newCatName.trim(),
          description: newCatDesc.trim() || null,
        })
        .select();
      if (error) throw error;
      setCategories([data[0], ...categories]);
      setNewCatName("");
      setNewCatDesc("");
      toast.success("Category added");
    } catch (error) {
      toast.error("Failed to add category");
    }
  }

  async function updateCategory(id: string, name: string, desc: string) {
    try {
      const { error } = await supabase
        .from("categories")
        .update({ name, description: desc || null })
        .eq("id", id);
      if (error) throw error;
      setCategories(
        categories.map((c) =>
          c.id === id ? { ...c, name, description: desc } : c,
        ),
      );
      setEditingCat(null);
      toast.success("Category updated");
    } catch (error) {
      toast.error("Failed to update");
    }
  }

  async function deleteCategory(id: string) {
    if (!confirm("Delete this category and all its subcategories?")) return;
    try {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
      setCategories(categories.filter((c) => c.id !== id));
      setSubcategories(subcategories.filter((s) => s.category_id !== id));
      if (selectedCategoryId === id) {
        // Select the first remaining category or null
        const remaining = categories.filter((c) => c.id !== id);
        setSelectedCategoryId(remaining.length > 0 ? remaining[0].id : null);
      }
      toast.success("Category deleted");
    } catch (error) {
      toast.error("Failed to delete");
    }
  }

  // ---- Subcategory CRUD ----
  async function addSubcategory() {
    if (!selectedCategoryId) return toast.error("Select a category first");
    if (!newSubName.trim()) return toast.error("Subcategory name required");
    try {
      const { data, error } = await supabase
        .from("subcategories")
        .insert({
          category_id: selectedCategoryId,
          name: newSubName.trim(),
          description: newSubDesc.trim() || null,
        })
        .select();
      if (error) throw error;
      setSubcategories([data[0], ...subcategories]);
      setNewSubName("");
      setNewSubDesc("");
      toast.success("Subcategory added");
    } catch (error) {
      toast.error("Failed to add subcategory");
    }
  }

  async function updateSubcategory(id: string, name: string, desc: string) {
    try {
      const { error } = await supabase
        .from("subcategories")
        .update({ name, description: desc || null })
        .eq("id", id);
      if (error) throw error;
      setSubcategories(
        subcategories.map((s) =>
          s.id === id ? { ...s, name, description: desc } : s,
        ),
      );
      setEditingSub(null);
      toast.success("Subcategory updated");
    } catch (error) {
      toast.error("Failed to update");
    }
  }

  async function deleteSubcategory(id: string) {
    if (!confirm("Delete this subcategory?")) return;
    try {
      const { error } = await supabase
        .from("subcategories")
        .delete()
        .eq("id", id);
      if (error) throw error;
      setSubcategories(subcategories.filter((s) => s.id !== id));
      toast.success("Subcategory deleted");
    } catch (error) {
      toast.error("Failed to delete");
    }
  }

  const filteredSubs = subcategories.filter(
    (s) => s.category_id === selectedCategoryId,
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight">
          Category Management
        </h1>
        <p className="text-muted-foreground">
          Organize your gallery and events with categories & subcategories
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Categories</p>
              <p className="text-2xl font-bold">{categories.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-accent/10 text-accent">
              <FolderTree className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Subcategories</p>
              <p className="text-2xl font-bold">{subcategories.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-green-500/10 text-green-600">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="text-lg font-bold text-green-600">Organized</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Arrangement: Categories as Tabs + Add Category Form */}
      <div className="space-y-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategoryId === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategoryId(cat.id)}
              className="rounded-full px-4 py-1 h-auto text-sm font-medium transition-all"
            >
              {cat.name}
              <Badge
                variant="secondary"
                className="ml-2 text-[10px] px-1.5 py-0"
              >
                {subcategories.filter((s) => s.category_id === cat.id).length}
              </Badge>
            </Button>
          ))}
          {/* Add Category Form inline */}
          <div className="flex items-center gap-2 ml-auto">
            <Input
              placeholder="New category"
              className="w-32 h-8 text-sm rounded-full"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
            />
            <Input
              placeholder="Desc"
              className="w-32 h-8 text-sm rounded-full"
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
            />
            <Button
              size="sm"
              onClick={addCategory}
              className="rounded-full gap-1"
            >
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
        </div>

        {/* Subcategories Panel for Selected Category */}
        {selectedCategoryId ? (
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif font-semibold text-lg">
                Subcategories for "
                {categories.find((c) => c.id === selectedCategoryId)?.name}"
              </h3>
              <Badge variant="outline">{filteredSubs.length} total</Badge>
            </div>

            {/* Add Subcategory Form */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Input
                placeholder="Subcategory name"
                className="w-48 h-9 rounded-full"
                value={newSubName}
                onChange={(e) => setNewSubName(e.target.value)}
              />
              <Input
                placeholder="Description (optional)"
                className="w-48 h-9 rounded-full"
                value={newSubDesc}
                onChange={(e) => setNewSubDesc(e.target.value)}
              />
              <Button
                size="sm"
                onClick={addSubcategory}
                className="rounded-full gap-1"
              >
                <Plus className="w-4 h-4" /> Add Subcategory
              </Button>
            </div>

            {/* Subcategories List */}
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {filteredSubs.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm border border-dashed rounded-xl">
                  No subcategories yet. Add one above.
                </div>
              ) : (
                filteredSubs.map((sub) => (
                  <div
                    key={sub.id}
                    className="group flex items-center justify-between p-3 rounded-xl border border-border bg-background hover:border-primary/30 transition-all duration-200 hover:shadow-sm"
                  >
                    <div className="flex-1 min-w-0">
                      {editingSub?.id === sub.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            defaultValue={sub.name}
                            className="h-8 text-sm rounded-lg flex-1"
                            autoFocus
                            onBlur={(e) => {
                              const val = e.target.value.trim();
                              if (val)
                                updateSubcategory(
                                  sub.id,
                                  val,
                                  editingSub.description || "",
                                );
                              else setEditingSub(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                const val = e.currentTarget.value.trim();
                                if (val)
                                  updateSubcategory(
                                    sub.id,
                                    val,
                                    editingSub.description || "",
                                  );
                                else setEditingSub(null);
                              }
                              if (e.key === "Escape") setEditingSub(null);
                            }}
                          />
                          <Input
                            defaultValue={sub.description || ""}
                            placeholder="Description"
                            className="h-8 text-sm rounded-lg flex-1"
                            onChange={(e) =>
                              setEditingSub({
                                ...editingSub,
                                description: e.target.value,
                              })
                            }
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={() => setEditingSub(null)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <p className="font-medium truncate">{sub.name}</p>
                          {sub.description && (
                            <p className="text-xs text-muted-foreground truncate">
                              {sub.description}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1 ml-2 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() =>
                          setEditingSub({
                            id: sub.id,
                            description: sub.description || "",
                          })
                        }
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => deleteSubcategory(sub.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-muted/20 border border-dashed rounded-xl text-muted-foreground">
            <FolderTree className="w-12 h-12 mx-auto text-muted-foreground/30 mb-2" />
            <p>Select a category to view and manage its subcategories</p>
          </div>
        )}
      </div>
    </div>
  );
}
