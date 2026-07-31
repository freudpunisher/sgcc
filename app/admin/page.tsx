"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Calendar,
  Loader2,
  Image as ImageIcon,
  Check,
  FolderOpen,
  FolderTree,
  X,
  Save,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import Image from "next/image";
import { EventForm } from "@/components/admin/event-form";
import { GalleryForm } from "@/components/admin/gallery-form";
import { LoginForm } from "@/components/admin/login-form";
import { AdminLayout } from "@/components/admin/admin-layout";
import { MessageList } from "@/components/admin/message-list";

// -------------------- Category Manager Component (unchanged) --------------------
function CategoryManager() {
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [editingSubcategory, setEditingSubcategory] = useState<any>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDesc, setNewCategoryDesc] = useState("");
  const [newSubcategoryName, setNewSubcategoryName] = useState("");
  const [newSubcategoryDesc, setNewSubcategoryDesc] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      setLoading(true);
      // Fetch categories
      const { data: cats, error: catError } = await supabase
        .from("categories")
        .select("*")
        .order("name");
      if (catError) throw catError;

      // Fetch subcategories
      const { data: subs, error: subError } = await supabase
        .from("subcategories")
        .select("*")
        .order("name");
      if (subError) throw subError;

      setCategories(cats || []);
      setSubcategories(subs || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  // ----- Category CRUD -----
  async function addCategory() {
    if (!newCategoryName.trim()) {
      toast.error("Category name is required");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("categories")
        .insert({
          name: newCategoryName.trim(),
          description: newCategoryDesc.trim() || null,
        })
        .select();
      if (error) throw error;
      setCategories([data[0], ...categories]);
      setNewCategoryName("");
      setNewCategoryDesc("");
      toast.success("Category added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add category");
    }
  }

  async function updateCategory(id: string, name: string, description: string) {
    try {
      const { error } = await supabase
        .from("categories")
        .update({ name, description: description || null })
        .eq("id", id);
      if (error) throw error;
      setCategories(
        categories.map((c) => (c.id === id ? { ...c, name, description } : c)),
      );
      setEditingCategory(null);
      toast.success("Category updated");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update category");
    }
  }

  async function deleteCategory(id: string) {
    if (!confirm("Delete this category and all its subcategories?")) return;
    try {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
      setCategories(categories.filter((c) => c.id !== id));
      setSubcategories(subcategories.filter((s) => s.category_id !== id));
      if (selectedCategoryId === id) setSelectedCategoryId(null);
      toast.success("Category deleted");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete category");
    }
  }

  // ----- Subcategory CRUD -----
  async function addSubcategory() {
    if (!selectedCategoryId) {
      toast.error("Select a category first");
      return;
    }
    if (!newSubcategoryName.trim()) {
      toast.error("Subcategory name is required");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("subcategories")
        .insert({
          category_id: selectedCategoryId,
          name: newSubcategoryName.trim(),
          description: newSubcategoryDesc.trim() || null,
        })
        .select();
      if (error) throw error;
      setSubcategories([data[0], ...subcategories]);
      setNewSubcategoryName("");
      setNewSubcategoryDesc("");
      toast.success("Subcategory added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add subcategory");
    }
  }

  async function updateSubcategory(
    id: string,
    name: string,
    description: string,
  ) {
    try {
      const { error } = await supabase
        .from("subcategories")
        .update({ name, description: description || null })
        .eq("id", id);
      if (error) throw error;
      setSubcategories(
        subcategories.map((s) =>
          s.id === id ? { ...s, name, description } : s,
        ),
      );
      setEditingSubcategory(null);
      toast.success("Subcategory updated");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update subcategory");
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
      console.error(error);
      toast.error("Failed to delete subcategory");
    }
  }

  // Filter subcategories for selected category
  const filteredSubs = subcategories.filter(
    (s) => s.category_id === selectedCategoryId,
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground">Loading categories...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">
            Category Management
          </h1>
          <p className="text-muted-foreground">
            Organize your content with categories and subcategories
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Total Categories
          </p>
          <h3 className="text-3xl font-bold">{categories.length}</h3>
        </div>
        <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Total Subcategories
          </p>
          <h3 className="text-3xl font-bold">{subcategories.length}</h3>
        </div>
        <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Status
          </p>
          <div className="flex items-center gap-2 text-green-600 font-bold">
            <Check className="w-5 h-5" />
            <span>Organized</span>
          </div>
        </div>
      </div>

      {/* Two columns: Categories list + Subcategories list */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Categories */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-primary" />
              Categories
            </h2>
            <div className="flex items-center gap-2">
              <Input
                placeholder="New category name"
                className="w-40 h-8 text-sm"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <Input
                placeholder="Description (optional)"
                className="w-40 h-8 text-sm"
                value={newCategoryDesc}
                onChange={(e) => setNewCategoryDesc(e.target.value)}
              />
              <Button size="sm" onClick={addCategory} className="rounded-xl">
                <Plus className="w-4 h-4 mr-1" /> Add
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            {categories.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                No categories yet.
              </p>
            ) : (
              categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`group flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all hover:shadow-sm ${
                    selectedCategoryId === cat.id
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                  onClick={() => setSelectedCategoryId(cat.id)}
                >
                  <div className="flex-1 min-w-0">
                    {editingCategory?.id === cat.id ? (
                      <div className="flex items-center gap-2">
                        <Input
                          defaultValue={cat.name}
                          className="h-7 text-sm"
                          autoFocus
                          onBlur={(e) => {
                            const newName = e.target.value.trim();
                            const desc = editingCategory?.description || "";
                            if (newName && newName !== cat.name) {
                              updateCategory(cat.id, newName, desc);
                            } else {
                              setEditingCategory(null);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              const input = e.currentTarget;
                              const newName = input.value.trim();
                              const desc = editingCategory?.description || "";
                              if (newName) {
                                updateCategory(cat.id, newName, desc);
                              } else {
                                setEditingCategory(null);
                              }
                            }
                            if (e.key === "Escape") setEditingCategory(null);
                          }}
                        />
                        <Input
                          defaultValue={cat.description || ""}
                          placeholder="Description"
                          className="h-7 text-sm"
                          onChange={(e) =>
                            setEditingCategory({
                              ...editingCategory,
                              description: e.target.value,
                            })
                          }
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 w-7 p-0"
                          onClick={() => {
                            const input = document.querySelector(
                              `[data-cat-id="${cat.id}"]`,
                            ) as HTMLInputElement;
                            if (input) {
                              const newName = input.value.trim();
                              const desc = editingCategory?.description || "";
                              if (newName) {
                                updateCategory(cat.id, newName, desc);
                              } else {
                                setEditingCategory(null);
                              }
                            }
                          }}
                        >
                          <Save className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 w-7 p-0"
                          onClick={() => setEditingCategory(null)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <>
                        <p className="font-medium truncate">{cat.name}</p>
                        {cat.description && (
                          <p className="text-xs text-muted-foreground truncate">
                            {cat.description}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1 ml-2 shrink-0">
                    <Badge variant="outline" className="text-[10px]">
                      {
                        subcategories.filter((s) => s.category_id === cat.id)
                          .length
                      }
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingCategory({
                          id: cat.id,
                          description: cat.description || "",
                        });
                      }}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-lg text-destructive hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCategory(cat.id);
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Subcategories for selected category */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-primary" />
              Subcategories
              {selectedCategoryId && (
                <span className="text-sm font-normal text-muted-foreground">
                  for "
                  {categories.find((c) => c.id === selectedCategoryId)?.name}"
                </span>
              )}
            </h2>
            {selectedCategoryId && (
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Name"
                  className="w-32 h-8 text-sm"
                  value={newSubcategoryName}
                  onChange={(e) => setNewSubcategoryName(e.target.value)}
                />
                <Input
                  placeholder="Description"
                  className="w-32 h-8 text-sm"
                  value={newSubcategoryDesc}
                  onChange={(e) => setNewSubcategoryDesc(e.target.value)}
                />
                <Button
                  size="sm"
                  onClick={addSubcategory}
                  className="rounded-xl"
                >
                  <Plus className="w-4 h-4 mr-1" /> Add
                </Button>
              </div>
            )}
          </div>

          {!selectedCategoryId ? (
            <div className="text-center py-12 bg-card border border-dashed rounded-xl text-muted-foreground">
              <FolderTree className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p>Select a category to manage its subcategories</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredSubs.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  No subcategories yet.
                </p>
              ) : (
                filteredSubs.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-border bg-card hover:border-primary/30 transition-all"
                  >
                    <div className="flex-1 min-w-0">
                      {editingSubcategory?.id === sub.id ? (
                        <div className="flex items-center gap-2">
                          <Input
                            defaultValue={sub.name}
                            className="h-7 text-sm"
                            autoFocus
                            onBlur={(e) => {
                              const newName = e.target.value.trim();
                              const desc =
                                editingSubcategory?.description || "";
                              if (newName && newName !== sub.name) {
                                updateSubcategory(sub.id, newName, desc);
                              } else {
                                setEditingSubcategory(null);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                const input = e.currentTarget;
                                const newName = input.value.trim();
                                const desc =
                                  editingSubcategory?.description || "";
                                if (newName) {
                                  updateSubcategory(sub.id, newName, desc);
                                } else {
                                  setEditingSubcategory(null);
                                }
                              }
                              if (e.key === "Escape")
                                setEditingSubcategory(null);
                            }}
                          />
                          <Input
                            defaultValue={sub.description || ""}
                            placeholder="Description"
                            className="h-7 text-sm"
                            onChange={(e) =>
                              setEditingSubcategory({
                                ...editingSubcategory,
                                description: e.target.value,
                              })
                            }
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => {
                              const input = document.querySelector(
                                `[data-sub-id="${sub.id}"]`,
                              ) as HTMLInputElement;
                              if (input) {
                                const newName = input.value.trim();
                                const desc =
                                  editingSubcategory?.description || "";
                                if (newName) {
                                  updateSubcategory(sub.id, newName, desc);
                                } else {
                                  setEditingSubcategory(null);
                                }
                              }
                            }}
                          >
                            <Save className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0"
                            onClick={() => setEditingSubcategory(null)}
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
                        className="h-7 w-7 rounded-lg"
                        onClick={() =>
                          setEditingSubcategory({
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
                        className="h-7 w-7 rounded-lg text-destructive hover:text-destructive"
                        onClick={() => deleteSubcategory(sub.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// -------------------- Main AdminPage --------------------
export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("events");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // ---- Filter states for gallery ----
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [selectedSubcategoryId, setSelectedSubcategoryId] =
    useState<string>("all");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
      if (session) fetchInitialData();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchInitialData();
    });

    return () => subscription.unsubscribe();
  }, [activeTab]);

  async function fetchInitialData() {
    if (activeTab === "messages" || activeTab === "categories") return;
    await fetchData();
    if (activeTab === "gallery") {
      await fetchCategoriesAndSubcategories();
    }
  }

  async function fetchCategoriesAndSubcategories() {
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
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }

  async function fetchData() {
    if (
      activeTab === "messages" ||
      activeTab === "overview" ||
      activeTab === "categories"
    )
      return;

    try {
      setLoading(true);
      const table = activeTab === "gallery" ? "gallery" : "events";

      let query = supabase.from(table).select("*");
      if (activeTab === "gallery") {
        // Join with categories and subcategories to get names
        query = supabase.from("gallery").select(`
            *,
            categories ( name ),
            subcategories ( name )
          `);
      }
      const { data, error } = await query.order("created_at", {
        ascending: false,
      });

      if (error) throw error;
      setData(data || []);
    } catch (error) {
      console.error(`Error fetching ${activeTab}:`, error);
      toast.error(`Failed to load ${activeTab}`);
    } finally {
      setLoading(false);
    }
  }

  async function deleteItem(id: string) {
    if (
      !confirm(
        `Are you sure you want to delete this ${activeTab === "gallery" ? "image" : "event"}?`,
      )
    )
      return;

    try {
      const table = activeTab === "gallery" ? "gallery" : "events";
      const { error } = await supabase.from(table).delete().eq("id", id);

      if (error) throw error;

      setData(data.filter((item) => item.id !== id));
      toast.success(
        `${activeTab === "gallery" ? "Image" : "Event"} deleted successfully`,
      );
    } catch (error) {
      console.error(`Error deleting ${activeTab}:`, error);
      toast.error(`Failed to delete ${activeTab}`);
    }
  }

  // ---- Filtered data ----
  const filteredData = data.filter((item) => {
    // Search filter
    const matchesSearch =
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchQuery.toLowerCase());

    // Category/subcategory filters (only for gallery)
    let matchesCategory = true;
    let matchesSubcategory = true;
    if (activeTab === "gallery") {
      if (selectedCategoryId !== "all") {
        matchesCategory = item.category_id === selectedCategoryId;
      }
      if (selectedSubcategoryId !== "all") {
        matchesSubcategory = item.subcategory_id === selectedSubcategoryId;
      }
    }
    return matchesSearch && matchesCategory && matchesSubcategory;
  });

  // Get filtered subcategories based on selected category
  const filteredSubs = subcategories.filter(
    (s) => s.category_id === selectedCategoryId,
  );

  // Reset subcategory filter when category changes
  useEffect(() => {
    if (selectedCategoryId !== "all") {
      // If subcategory is not in the filtered list, reset it
      const validSub = filteredSubs.some((s) => s.id === selectedSubcategoryId);
      if (!validSub && selectedSubcategoryId !== "all") {
        setSelectedSubcategoryId("all");
      }
    } else {
      setSelectedSubcategoryId("all");
    }
  }, [selectedCategoryId, filteredSubs, selectedSubcategoryId]);

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setSelectedItem(null);
    setIsDialogOpen(true);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse">
          Initializing Portal...
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/10 p-4">
        <LoginForm onSuccess={() => fetchInitialData()} />
      </div>
    );
  }

  return (
    <AdminLayout
      onLogout={() => setSession(null)}
      activeTab={activeTab}
      onTabChange={(tab) => {
        setActiveTab(tab);
        setSearchQuery("");
        setSelectedCategoryId("all");
        setSelectedSubcategoryId("all");
      }}
    >
      {activeTab === "messages" ? (
        <MessageList />
      ) : activeTab === "categories" ? (
        <CategoryManager />
      ) : (
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-serif font-bold text-foreground capitalize">
                {activeTab} Management
              </h1>
              <p className="text-muted-foreground">
                {activeTab === "gallery"
                  ? "Curate the church visual experience and media gallery"
                  : "Manage your upcoming church programs and activities"}
              </p>
            </div>

            {activeTab !== "overview" && (
              <Button
                onClick={handleAdd}
                className="rounded-xl bg-primary hover:bg-primary/90 flex items-center gap-2 shadow-lg shadow-primary/20"
              >
                <Plus className="w-4 h-4" />
                Add {activeTab === "gallery" ? "New Photo" : "New Event"}
              </Button>
            )}
          </div>

          {activeTab === "overview" ? (
            <div className="text-center py-20 bg-card border border-border border-dashed rounded-3xl">
              <h2 className="text-2xl font-serif font-bold mb-2">
                Welcome to your dashboard
              </h2>
              <p className="text-muted-foreground mb-6">
                Select a tab from the sidebar to manage your church content.
              </p>
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Total {activeTab === "gallery" ? "Photos" : "Events"}
                  </p>
                  <h3 className="text-3xl font-bold">{data.length}</h3>
                </div>
                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Latest Upload
                  </p>
                  <h3 className="text-xl font-bold text-primary truncate">
                    {data.length > 0 ? data[0].title : "None"}
                  </h3>
                </div>
                <div className="bg-card border border-border p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    Status
                  </p>
                  <div className="flex items-center gap-2 text-green-600 font-bold">
                    <Check className="w-5 h-5" />
                    <span>Live & Connected</span>
                  </div>
                </div>
              </div>

              {/* Search + Filters */}
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder={`Search ${activeTab}...`}
                    className="pl-12 py-6 rounded-2xl bg-card border-border/50 focus:bg-background transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Category / Subcategory filters (only for gallery) */}
                {activeTab === "gallery" && (
                  <div className="flex flex-wrap gap-2 items-center">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Filter className="w-4 h-4" />
                      <span className="text-sm font-medium">Filter:</span>
                    </div>
                    <Select
                      value={selectedCategoryId}
                      onValueChange={(val) => {
                        setSelectedCategoryId(val);
                        if (val === "all") setSelectedSubcategoryId("all");
                      }}
                    >
                      <SelectTrigger className="w-[160px] rounded-xl">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={selectedSubcategoryId}
                      onValueChange={setSelectedSubcategoryId}
                      disabled={selectedCategoryId === "all"}
                    >
                      <SelectTrigger className="w-[160px] rounded-xl">
                        <SelectValue
                          placeholder={
                            selectedCategoryId === "all"
                              ? "Select a category first"
                              : "All Subcategories"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Subcategories</SelectItem>
                        {filteredSubs.map((sub) => (
                          <SelectItem key={sub.id} value={sub.id}>
                            {sub.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              {/* List Content */}
              <div className="space-y-4">
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                    <p className="text-muted-foreground">
                      Syncing {activeTab}...
                    </p>
                  </div>
                ) : filteredData.length > 0 ? (
                  <div
                    className={`
                    ${
                      activeTab === "gallery"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                        : "space-y-4"
                    }
                  `}
                  >
                    {filteredData.map((item) => (
                      <div
                        key={item.id}
                        className={`
                          group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300
                          ${activeTab === "gallery" ? "flex flex-col" : "flex flex-col md:flex-row items-center gap-6 p-4"}
                        `}
                      >
                        {activeTab === "gallery" ? (
                          <>
                            <div className="relative aspect-video w-full overflow-hidden bg-secondary">
                              <Image
                                src={item.image_url}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform group-hover:scale-105"
                              />
                              <div className="absolute top-2 right-2 flex gap-2">
                                <Badge className="bg-primary/90 backdrop-blur-sm">
                                  {item.categories?.name || "Uncategorized"}
                                </Badge>
                                {item.subcategories?.name && (
                                  <Badge
                                    variant="secondary"
                                    className="backdrop-blur-sm"
                                  >
                                    {item.subcategories.name}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                              <h3 className="font-bold text-lg mb-1 truncate">
                                {item.title}
                              </h3>
                              <p className="text-xs text-muted-foreground mb-4">
                                {item.date || "No date"}
                              </p>
                              <div className="flex items-center gap-2 mt-auto">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 rounded-xl"
                                  onClick={() => handleEdit(item)}
                                >
                                  <Pencil className="w-3.5 h-3.5 mr-2" /> Edit
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 rounded-xl text-destructive hover:bg-destructive/5"
                                  onClick={() => deleteItem(item.id)}
                                >
                                  <Trash2 className="w-3.5 h-3.5 mr-2" /> Delete
                                </Button>
                              </div>
                            </div>
                          </>
                        ) : (
                          // Events layout (unchanged)
                          <>
                            <div className="relative w-full md:w-32 h-24 rounded-xl overflow-hidden shadow-inner bg-secondary/50 flex-shrink-0">
                              {item.image_url ? (
                                <Image
                                  src={item.image_url}
                                  alt={item.title}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <Calendar className="w-6 h-6 text-muted-foreground/30" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge
                                  variant="outline"
                                  className="capitalize text-[10px] font-bold"
                                >
                                  {item.category}
                                </Badge>
                                {item.featured && (
                                  <Badge className="bg-accent text-accent-foreground text-[10px] px-1.5 py-0.5">
                                    Featured
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-lg font-bold text-foreground mb-1 truncate">
                                {item.title}
                              </h3>
                              <div className="text-xs text-muted-foreground">
                                {item.date} • {item.time}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-auto">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleEdit(item)}
                                className="rounded-xl border-border hover:border-primary/50 transition-all shadow-sm"
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => deleteItem(item.id)}
                                className="rounded-xl border-border hover:border-destructive hover:text-destructive transition-all shadow-sm"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-card border border-border border-dashed rounded-3xl">
                    <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-medium">No records found</h3>
                    <p className="text-muted-foreground mb-6">
                      Start by adding your first {activeTab} item.
                    </p>
                    <Button onClick={handleAdd} className="rounded-xl px-10">
                      Create {activeTab.slice(0, -1)}
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {isDialogOpen &&
          (activeTab === "gallery" ? (
            <GalleryForm
              item={selectedItem}
              onSuccess={() => {
                fetchData();
                fetchCategoriesAndSubcategories();
              }}
              onClose={() => setIsDialogOpen(false)}
            />
          ) : (
            <EventForm
              event={selectedItem}
              onSuccess={() => fetchData()}
              onClose={() => setIsDialogOpen(false)}
            />
          ))}
      </Dialog>
    </AdminLayout>
  );
}
