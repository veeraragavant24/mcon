
import { useEffect, useState, type FormEvent } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Newspaper,
  CalendarDays,
  Upload,
  X,
  Image as ImageIcon,
  Video,
  Loader2,
} from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  category: "News" | "Event";
  eventDate?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  isPublished: boolean;
  isFeatured: boolean;
}

interface AdminNewsEventsProps {
  onLogout: () => void;
}

const API = "/api/admin/news-events";

export default function AdminNewsEvents({
  onLogout,
}: AdminNewsEventsProps) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<"News" | "Event">("News");
  const [eventDate, setEventDate] = useState("");
  const [media, setMedia] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [message, setMessage] = useState("");

  const token = sessionStorage.getItem("mcon_admin_token");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const loadItems = async () => {
    try {
      setLoading(true);

      const response = await fetch(API, { headers });

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("mcon_admin_token");
        onLogout();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load news and events.");
      }

      const data = await response.json();
      const records = Array.isArray(data)
  ? data
  : Array.isArray(data.value)
    ? data.value
    : Array.isArray(data.items)
      ? data.items
      : [];

setItems(records);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      onLogout();
      return;
    }

    loadItems();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("News");
    setEventDate("");
    setMedia(null);
    setIsFeatured(false);
    setIsPublished(false);
    setEditingId(null);
    setShowForm(false);
  };

  const editItem = (item: NewsItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category);
    setEventDate(item.eventDate?.slice(0, 10) || "");
    setIsFeatured(item.isFeatured);
    setIsPublished(item.isPublished);
    setMedia(null);
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveItem = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!title.trim() || !description.trim()) {
      setMessage("Please enter a title and description.");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("category", category);
      formData.append("eventDate", eventDate);
      formData.append("isFeatured", String(isFeatured));
      formData.append("isPublished", String(isPublished));

      if (media) {
        formData.append("media", media);
      }

      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers,
          body: formData,
        }
      );

     const responseText = await response.text();

let data: { message?: string } = {};

try {
  data = responseText ? JSON.parse(responseText) : {};
} catch {
  data = {};
}

if (!response.ok) {
  throw new Error(
    data.message || `Save failed. Server returned HTTP ${response.status}.`
  );
}

      setMessage(editingId ? "Item updated successfully." : "Item created successfully.");
      resetForm();
      await loadItems();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to save item."
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers,
      });

      if (!response.ok) {
        throw new Error("Unable to delete this item.");
      }

      setMessage("Item deleted successfully.");
      await loadItems();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to delete item."
      );
    }
  };

  const togglePublish = async (item: NewsItem) => {
    try {
      const response = await fetch(`${API}/${item.id}/publish`, {
        method: "PATCH",
        headers: {
          ...headers,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isPublished: !item.isPublished,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to update publishing status.");
      }

      await loadItems();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to update status."
      );
    }
  };

  const logout = () => {
    sessionStorage.removeItem("mcon_admin_token");
    onLogout();
  };

  return (
    <main className="min-h-screen bg-[#F3F6FC]">
      <header className="bg-[#071A36] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-6 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
              Madha College of Nursing
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-blue-100/70">
              Manage your college news and events
            </p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#071A36]">
              News & Events
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Create and manage website announcements.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#0D4CC0] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#071A36]"
          >
            <Plus size={18} />
            Add New
          </button>
        </div>

        {message && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-blue-100 bg-white px-5 py-4 text-sm text-[#0D4CC0]">
            {message}
            <button onClick={() => setMessage("")}>
              <X size={17} />
            </button>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={saveItem}
            className="mb-10 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#071A36]">
                {editingId ? "Edit News / Event" : "Create News / Event"}
              </h3>

              <button type="button" onClick={resetForm}>
                <X className="text-slate-400" />
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Content Type
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as "News" | "Event")
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="News">News</option>
                  <option value="Event">Event</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  {category === "Event" ? "Event Date" : "Date"}
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter news or event title"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-600"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write the full description..."
                  rows={5}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-600"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Upload Image or Video
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-8 text-center transition hover:bg-blue-50">
                  {media?.type.startsWith("video/") ? (
                    <Video size={28} className="mb-2 text-blue-700" />
                  ) : (
                    <Upload size={28} className="mb-2 text-blue-700" />
                  )}

                  <span className="text-sm font-semibold text-[#071A36]">
                    {media ? media.name : "Choose an image or video"}
                  </span>
                  <span className="mt-1 text-xs text-slate-400">
                    Supported: JPG, PNG, WEBP, MP4, WEBM
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                    className="hidden"
                    onChange={(e) => setMedia(e.target.files?.[0] || null)}
                  />
                </label>

                {media && (
                  <button
                    type="button"
                    onClick={() => setMedia(null)}
                    className="mt-2 text-xs font-semibold text-red-600"
                  >
                    Remove selected file
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 accent-blue-700"
                />
                Show in featured slider
              </label>

              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 accent-blue-700"
                />
                Publish immediately
              </label>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-[#0D4CC0] px-7 py-3 font-bold text-white hover:bg-[#071A36] disabled:opacity-60"
              >
                {saving && <Loader2 size={17} className="animate-spin" />}
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update"
                    : "Save News / Event"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mb-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Newspaper className="mb-3 text-blue-700" />
            <p className="text-2xl font-bold text-[#071A36]">
              {items.filter((item) => item.category === "News").length}
            </p>
            <p className="text-sm text-slate-500">Total News</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <CalendarDays className="mb-3 text-blue-700" />
            <p className="text-2xl font-bold text-[#071A36]">
              {items.filter((item) => item.category === "Event").length}
            </p>
            <p className="text-sm text-slate-500">Total Events</p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <ImageIcon className="mb-3 text-blue-700" />
            <p className="text-2xl font-bold text-[#071A36]">
              {items.filter((item) => item.isPublished).length}
            </p>
            <p className="text-sm text-slate-500">Published Items</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-5">
            <h3 className="font-bold text-[#071A36]">All News & Events</h3>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
              <Loader2 className="animate-spin" />
              Loading content...
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <Newspaper size={36} className="mx-auto mb-3 text-slate-300" />
              <p className="font-semibold text-[#071A36]">
                No news or events added yet
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Click Add New to publish your first item.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-50">
                    {item.mediaUrl && item.mediaType === "image" ? (
                      <img
                        src={item.mediaUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : item.mediaType === "video" ? (
                      <Video className="text-blue-700" />
                    ) : (
                      <Newspaper className="text-blue-700" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                        {item.category}
                      </span>

                      {item.isFeatured && (
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                          Featured
                        </span>
                      )}
                    </div>

                    <h4 className="font-bold text-[#071A36]">
                      {item.title}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                      {item.description}
                    </p>

                    {item.eventDate && (
                      <p className="mt-2 text-xs text-slate-400">
                        {new Date(item.eventDate).toLocaleDateString("en-IN")}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => togglePublish(item)}
                      className={`rounded-lg px-3 py-2 text-xs font-bold ${
                        item.isPublished
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Draft"}
                    </button>

                    <button
                      onClick={() => editItem(item)}
                      className="rounded-lg bg-blue-50 p-2.5 text-blue-700 hover:bg-blue-100"
                      aria-label="Edit item"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      className="rounded-lg bg-red-50 p-2.5 text-red-600 hover:bg-red-100"
                      aria-label="Delete item"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
