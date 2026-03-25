"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Upload,
  X,
  Package,
  Lock,
  ArrowLeft,
  CheckCircle,
  ImageIcon,
  ExternalLink,
  Pencil,
  Save,
} from "lucide-react";
import { productCategories } from "@/lib/data";
import { getProductSlug } from "@/lib/products";
import type { Product } from "@/lib/types";

// ── change this to a strong password ──────────────────────────────────────────
const ADMIN_PASSWORD = "omadmin2024";
// ──────────────────────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  name: "",
  category: "customized",
  description: "",
  image: "",
  features: "",
  applications: "",
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null); // null = add mode
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // ── auth ──────────────────────────────────────────────────────────────────
  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  }

  // ── load dynamic products ─────────────────────────────────────────────────
  useEffect(() => {
    if (!authed) return;
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, [authed]);

  // ── image upload ──────────────────────────────────────────────────────────
  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) {
        setForm((f) => ({ ...f, image: data.url }));
        setPreviewUrl(data.url);
      }
    } catch {
      alert("Image upload failed. Please try pasting a URL instead.");
    } finally {
      setUploading(false);
    }
  }

  function handleUrlInput(val: string) {
    setForm((f) => ({ ...f, image: val }));
    setPreviewUrl(val);
  }

  // ── start editing an existing product ────────────────────────────────────
  function startEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      image: product.image || "",
      features: (product.features || []).join("\n"),
      applications: (product.applications || []).join("\n"),
    });
    setPreviewUrl(product.image || "");
    setSaveMsg("");
    // scroll to form
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  // ── cancel edit ───────────────────────────────────────────────────────────
  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setPreviewUrl("");
    setSaveMsg("");
    if (fileRef.current) fileRef.current.value = "";
  }

  // ── save product (add or update) ──────────────────────────────────────────
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.description) return;
    setSaving(true);
    setSaveMsg("");

    const features = form.features.split("\n").map((s) => s.trim()).filter(Boolean);
    const applications = form.applications.split("\n").map((s) => s.trim()).filter(Boolean);
    const payload = { ...form, features, applications };

    try {
      if (editingId !== null) {
        // ── UPDATE existing product ──
        const res = await fetch(`/api/products/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const updated = await res.json();
          setProducts((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
          cancelEdit();
          setSaveMsg("Product updated successfully!");
          setTimeout(() => setSaveMsg(""), 3000);
        } else {
          setSaveMsg("Failed to update. Please try again.");
        }
      } else {
        // ── ADD new product ──
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const created = await res.json();
          setProducts((prev) => [...prev, created]);
          setForm(EMPTY_FORM);
          setPreviewUrl("");
          if (fileRef.current) fileRef.current.value = "";
          setSaveMsg("Product added successfully!");
          setTimeout(() => setSaveMsg(""), 3000);
        } else {
          setSaveMsg("Failed to save. Please try again.");
        }
      }
    } finally {
      setSaving(false);
    }
  }

  // ── delete product ────────────────────────────────────────────────────────
  async function handleDelete(id: number) {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteId(null);
    if (editingId === id) cancelEdit();
  }

  // ── login screen ──────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-[#0D1B2E] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="flex justify-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#29ABE2]/20 border border-[#29ABE2]/40 flex items-center justify-center">
              <Lock size={24} className="text-[#29ABE2]" />
            </div>
          </div>
          <h1 className="font-syne font-extrabold text-white text-2xl text-center mb-1">Admin Panel</h1>
          <p className="text-white/40 font-dm text-sm text-center mb-8">OM India — Product Management</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Enter admin password"
              className={`w-full bg-[#162640] border ${pwError ? "border-red-400" : "border-[#29ABE2]/30"} text-white font-dm text-sm rounded-xl px-4 py-3 outline-none focus:border-[#29ABE2] transition-colors placeholder-white/30`}
            />
            {pwError && <p className="text-red-400 font-dm text-xs">Incorrect password.</p>}
            <button type="submit" className="w-full bg-[#29ABE2] hover:bg-[#1A8EC0] text-white font-syne font-bold text-sm py-3 rounded-xl transition-colors">
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-white/30 hover:text-white/60 font-dm text-xs transition-colors inline-flex items-center gap-1">
              <ArrowLeft size={12} /> Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── main admin UI ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      {/* Header */}
      <header className="bg-[#0D1B2E] border-b border-[#29ABE2]/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#29ABE2]/20 flex items-center justify-center">
              <Package size={16} className="text-[#29ABE2]" />
            </div>
            <div>
              <h1 className="font-syne font-bold text-white text-base leading-none">Product Admin</h1>
              <p className="text-white/40 font-dm text-xs mt-0.5">OM India — Manage dynamic products</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/products" target="_blank" className="text-white/50 hover:text-white font-dm text-xs inline-flex items-center gap-1.5 transition-colors">
              View Products Page <ExternalLink size={11} />
            </Link>
            <button onClick={() => setAuthed(false)} className="text-white/30 hover:text-white/60 font-dm text-xs transition-colors">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-[420px_1fr] gap-8 items-start">

        {/* ── Add / Edit Form ─────────────────────────────────────────────── */}
        <div ref={formRef} className="bg-white rounded-2xl border border-[#E8EDF3] shadow-sm overflow-hidden sticky top-6">
          {/* Form header — changes based on mode */}
          <div className={`px-6 py-4 flex items-center justify-between ${editingId !== null ? "bg-[#1E3A5F]" : "bg-[#0D1B2E]"}`}>
            <h2 className="font-syne font-bold text-white text-base flex items-center gap-2">
              {editingId !== null ? (
                <><Pencil size={15} className="text-[#29ABE2]" /> Edit Product</>
              ) : (
                <><Plus size={16} className="text-[#29ABE2]" /> Add New Product</>
              )}
            </h2>
            {editingId !== null && (
              <button onClick={cancelEdit} className="text-white/40 hover:text-white transition-colors">
                <X size={16} />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Product Name */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">Product Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Steel Strapping"
                className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg px-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg px-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors bg-white"
              >
                {productCategories.filter((c) => c.id !== "all").map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">Description *</label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Short description of the product..."
                className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg px-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors resize-none"
              />
            </div>

            {/* Key Features */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">
                Key Features <span className="text-[#6B7A8D] font-normal">(one per line)</span>
              </label>
              <textarea
                rows={4}
                value={form.features}
                onChange={(e) => setForm((f) => ({ ...f, features: e.target.value }))}
                placeholder={"Moisture-resistant barrier\nCustom size available\nISPM-15 certified"}
                className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg px-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors resize-none"
              />
            </div>

            {/* Applications */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">
                Applications <span className="text-[#6B7A8D] font-normal">(one per line)</span>
              </label>
              <textarea
                rows={3}
                value={form.applications}
                onChange={(e) => setForm((f) => ({ ...f, applications: e.target.value }))}
                placeholder={"Heavy machinery\nExport cargo\nAutomotive parts"}
                className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg px-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors resize-none"
              />
            </div>

            {/* Image */}
            <div>
              <label className="block text-[#0D1B2E] font-dm font-semibold text-xs mb-1.5">Product Image</label>
              <div className="flex gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex-1 border-2 border-dashed border-[#E8EDF3] hover:border-[#29ABE2]/50 rounded-lg py-3 flex items-center justify-center gap-2 text-[#6B7A8D] hover:text-[#29ABE2] text-sm font-dm transition-colors"
                >
                  <Upload size={14} />
                  {uploading ? "Uploading…" : "Upload image"}
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </div>
              <div className="relative">
                <ImageIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7A8D]" />
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => handleUrlInput(e.target.value)}
                  placeholder="Or paste image URL…"
                  className="w-full border border-[#E8EDF3] focus:border-[#29ABE2] rounded-lg pl-9 pr-3 py-2.5 text-sm font-dm text-[#0D1B2E] outline-none transition-colors"
                />
              </div>
              {previewUrl && (
                <div className="mt-3 relative rounded-lg overflow-hidden h-36 bg-[#0D1B2E]">
                  <Image
                    src={previewUrl}
                    alt="Preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewUrl("");
                      setForm((f) => ({ ...f, image: "" }));
                      if (fileRef.current) fileRef.current.value = "";
                    }}
                    className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-[#29ABE2] hover:bg-[#1A8EC0] disabled:opacity-50 text-white font-syne font-bold text-sm py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {saving ? "Saving…" : editingId !== null ? (
                  <><Save size={15} /> Save Changes</>
                ) : (
                  <><Plus size={16} /> Add Product</>
                )}
              </button>
              {editingId !== null && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-4 bg-[#F4F7FA] hover:bg-[#E8EDF3] text-[#6B7A8D] font-dm font-semibold text-sm rounded-xl transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>

            {saveMsg && (
              <div className={`flex items-center gap-2 text-sm font-dm px-4 py-2.5 rounded-lg ${saveMsg.includes("success") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                {saveMsg.includes("success") && <CheckCircle size={14} />}
                {saveMsg}
              </div>
            )}
          </form>
        </div>

        {/* ── Product List ─────────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-syne font-bold text-[#0D1B2E] text-xl">
              Dynamic Products
              <span className="ml-2 text-sm font-dm font-normal text-[#6B7A8D]">
                ({products.length} added)
              </span>
            </h2>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E8EDF3] p-14 text-center">
              <Package size={36} className="text-[#E8EDF3] mx-auto mb-3" />
              <p className="text-[#6B7A8D] font-dm text-sm">No dynamic products yet. Add one using the form.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {products.map((p) => {
                const slug = getProductSlug(p.name);
                const isEditing = editingId === p.id;
                return (
                  <div
                    key={p.id}
                    className={`bg-white rounded-xl border overflow-hidden transition-all ${isEditing ? "border-[#29ABE2] ring-2 ring-[#29ABE2]/20" : "border-[#E8EDF3]"}`}
                  >
                    {/* Image */}
                    <div className="relative h-40 bg-[#0D1B2E]">
                      <Image
                        src={p.image || `https://placehold.co/400x300/0D1B2E/29ABE2?text=${encodeURIComponent(p.name)}`}
                        alt={p.name}
                        fill
                        className="object-cover opacity-90"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2E]/60 to-transparent" />

                      {/* Editing badge */}
                      {isEditing && (
                        <div className="absolute top-2 left-2 bg-[#29ABE2] text-white text-xs font-dm font-semibold px-2 py-0.5 rounded-md">
                          Editing
                        </div>
                      )}

                      {/* Delete confirm overlay */}
                      {deleteId === p.id ? (
                        <div className="absolute inset-0 bg-[#0D1B2E]/85 flex flex-col items-center justify-center gap-2">
                          <p className="text-white font-dm text-xs text-center px-4">Delete this product?</p>
                          <div className="flex gap-2">
                            <button onClick={() => handleDelete(p.id)} className="bg-red-500 hover:bg-red-600 text-white text-xs font-dm px-3 py-1.5 rounded-lg transition-colors">
                              Yes, delete
                            </button>
                            <button onClick={() => setDeleteId(null)} className="bg-white/20 hover:bg-white/30 text-white text-xs font-dm px-3 py-1.5 rounded-lg transition-colors">
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute top-2 right-2 flex gap-1">
                          <button
                            onClick={() => startEdit(p)}
                            className={`rounded-lg p-1.5 transition-colors ${isEditing ? "bg-[#29ABE2] text-white" : "bg-black/50 hover:bg-[#29ABE2] text-white"}`}
                            title="Edit product"
                          >
                            <Pencil size={12} />
                          </button>
                          <button
                            onClick={() => setDeleteId(p.id)}
                            className="bg-black/50 hover:bg-red-600 text-white rounded-lg p-1.5 transition-colors"
                            title="Delete product"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-[#29ABE2] font-dm text-xs font-semibold uppercase tracking-widest mb-1">
                        {p.category}
                      </p>
                      <h3 className="font-syne font-bold text-[#0D1B2E] text-sm leading-tight mb-1 line-clamp-2">
                        {p.name}
                      </h3>
                      <p className="text-[#6B7A8D] font-dm text-xs line-clamp-2 mb-3">
                        {p.description}
                      </p>
                      <Link
                        href={`/product/${slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-[#29ABE2] font-dm text-xs font-semibold hover:underline"
                      >
                        View detail page <ExternalLink size={10} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Info box */}
          <div className="mt-6 bg-[#29ABE2]/10 border border-[#29ABE2]/25 rounded-xl p-4">
            <p className="text-[#1A8EC0] font-dm text-xs leading-relaxed">
              <strong>Note:</strong> Products added here appear immediately on the{" "}
              <Link href="/products" target="_blank" className="underline font-semibold">Products page</Link>.
              To edit <strong>built-in static products</strong>, open{" "}
              <code className="bg-[#29ABE2]/15 px-1 rounded text-xs">lib/data.ts</code> and update the <code className="bg-[#29ABE2]/15 px-1 rounded text-xs">products</code> array.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
