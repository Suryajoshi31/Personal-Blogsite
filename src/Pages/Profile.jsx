import { useState, useEffect, useRef } from "react";
import BlogCard from "../Components/BlogCard";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../utils/api";
import api, { API_BASE_URL } from "../utils/api";

const CATEGORIES = ["Technology", "Lifestyle", "Travel", "Health", "Sports", "Politics"];

// ─────────────────────────────────────────────
// Edit Profile Modal
// ─────────────────────────────────────────────
const EditProfileModal = ({ user, onClose, onSave }) => {
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [preview, setPreview] = useState(user?.avatar ? `${API_BASE_URL}${user.avatar}` : null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }
    setError("");
    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setError("Name is required."); return; }
    setSaving(true);
    setError("");

    try {
      let updatedUser = { ...user };

      // 1. Upload avatar first if a new one was selected
      if (avatarFile) {
        const formData = new FormData();
        formData.append("avatar", avatarFile);
        const avatarRes = await api.post("/api/user/avatar", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        updatedUser = { ...updatedUser, ...avatarRes.data.user };
      }

      // 2. Update name + bio
      const profileRes = await api.put("/api/user/profile", { name: name.trim(), bio: bio.trim() });
      updatedUser = { ...updatedUser, ...profileRes.data.user };

      onSave(updatedUser);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Get initials for avatar fallback
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600" />

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900">Edit Profile</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Avatar Picker */}
          <div className="flex flex-col items-center mb-6">
            <p className="text-sm text-gray-500 mb-3 font-medium">Profile Photo</p>
            <div className="relative group">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden cursor-pointer ring-2 ring-amber-300 hover:ring-amber-500 transition-all duration-200 group-hover:opacity-90"
              >
                {preview ? (
                  <img src={preview} alt="Avatar preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-white text-3xl font-extrabold select-none">
                    {initials}
                  </div>
                )}
              </div>
              {/* Camera overlay */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <p className="text-xs text-gray-400 mt-2">Click photo to choose from gallery • Max 5 MB</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all bg-gray-50 focus:bg-white text-gray-900"
                placeholder="Your full name"
                required
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Bio <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                maxLength={300}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all bg-gray-50 focus:bg-white text-gray-900 resize-none"
                placeholder="Tell the world a little about yourself..."
              />
              <p className="text-xs text-gray-400 text-right mt-1">{bio.length}/300</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 py-3 bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Main Profile Page
// ─────────────────────────────────────────────
const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState("saved");
  const [publishedBlogs, setPublishedBlogs] = useState([]);
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // ── Get initials ──
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const avatarUrl = user?.avatar ? `${API_BASE_URL}${user.avatar}` : null;

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  // ── Load saved blogs from localStorage ──
  useEffect(() => {
    const loadSaved = () => {
      const saved = JSON.parse(localStorage.getItem("savedBlogs")) || [];
      setSavedBlogs(saved);
    };
    loadSaved();
    window.addEventListener("savedBlogsUpdated", loadSaved);
    return () => window.removeEventListener("savedBlogsUpdated", loadSaved);
  }, []);

  // ── Fetch published blogs from API ──
  const fetchMyPosts = async () => {
    setLoadingBlogs(true);
    try {
      const res = await api.get("/api/posts/my/posts");
      setPublishedBlogs(res.data.posts || []);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoadingBlogs(false);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  // ── Blog form state ──
  const [formData, setFormData] = useState({
    title: "",
    category: "Technology",
    coverImage: "",
    description: "",
    content: "",
  });
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setPublishError("");
    setPublishing(true);

    try {
      await api.post("/api/posts", {
        title: formData.title,
        description: formData.description,
        content: formData.content,
        category: formData.category,
        coverImage: formData.coverImage || null,
      });

      setFormData({ title: "", category: "Technology", coverImage: "", description: "", content: "" });
      await fetchMyPosts();
      setActiveTab("published");
      setSuccessMsg("Blog published successfully! 🎉");
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) {
      setPublishError(err.response?.data?.message || "Failed to publish. Please try again.");
    } finally {
      setPublishing(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await api.delete(`/api/posts/${postId}`);
      setPublishedBlogs((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // ── Handle profile edit save ──
  const handleProfileSave = (updatedUser) => {
    updateUser(updatedUser);
    setShowEditModal(false);
    setSuccessMsg("Profile updated successfully! ✨");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* Success Toast */}
      {successMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-green-600 text-white px-5 py-3.5 rounded-2xl shadow-2xl font-semibold text-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {successMsg}
        </div>
      )}

      {/* ── Profile Header Card ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-10">
        <div className="h-36 bg-gradient-to-r from-amber-600 via-amber-700 to-orange-600 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
          <div className="absolute bottom-0 left-10 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 blur-2xl" />
        </div>

        <div className="px-8 pb-8 flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 relative">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-xl bg-white relative z-10 flex-shrink-0">
            {avatarUrl ? (
              <img src={avatarUrl} alt={user?.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-4xl font-extrabold text-white select-none">
                {initials}
              </div>
            )}
          </div>

          <div className="flex-grow text-center md:text-left mb-2 mt-4 md:mt-0">
            <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
            <p className="text-amber-700 font-medium">{user?.email}</p>
            {user?.bio && (
              <p className="text-gray-600 mt-2 max-w-2xl text-sm leading-relaxed">{user.bio}</p>
            )}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-100 text-amber-700 px-3 py-1 rounded-full capitalize">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {user?.role || "user"}
              </span>
              <span className="text-xs text-gray-400">🗓️ Member since {joinDate}</span>
            </div>
          </div>

          <button
            id="edit-profile-btn"
            onClick={() => setShowEditModal(true)}
            className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-orange-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex items-center gap-2 mb-2 mt-4 md:mt-0 flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Edit Profile
          </button>
        </div>
      </div>

      {/* ── Tabs Navigation ── */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-8">
        {[
          { id: "saved", label: "Saved Blogs", icon: "🔖" },
          { id: "published", label: `My Blogs (${publishedBlogs.length})`, icon: "📝" },
          { id: "add", label: "Write a Blog", icon: "✍️" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === tab.id
                ? "border-amber-700 text-amber-700"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div className="min-h-[400px]">

        {/* Saved Blogs Tab */}
        {activeTab === "saved" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedBlogs.length > 0 ? (
              savedBlogs.map((blog) => <BlogCard key={blog.id} {...blog} />)
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <div className="text-5xl mb-4">🔖</div>
                <p className="text-gray-700 font-semibold text-lg">No saved blogs yet</p>
                <p className="text-gray-400 mt-2 text-sm text-center max-w-sm">
                  Explore blogs and click the bookmark icon to save them for later!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Published Blogs Tab */}
        {activeTab === "published" && (
          <div>
            {loadingBlogs ? (
              <div className="flex justify-center py-20">
                <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : publishedBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {publishedBlogs.map((blog) => (
                  <div key={blog.id} className="relative group">
                    <BlogCard
                      id={blog.id}
                      title={blog.title}
                      description={blog.description}
                      image={blog.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600"}
                      author={blog.author?.name || user?.name}
                      date={new Date(blog.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    />
                    {/* Delete button overlay */}
                    <button
                      onClick={() => handleDeletePost(blog.id)}
                      className="absolute top-3 left-3 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer z-10"
                      title="Delete post"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                <div className="text-5xl mb-4">📝</div>
                <p className="text-gray-700 font-semibold text-lg">No published blogs yet</p>
                <button
                  onClick={() => setActiveTab("add")}
                  className="mt-4 px-6 py-2.5 bg-amber-700 text-white font-semibold rounded-xl hover:bg-amber-800 transition-colors cursor-pointer"
                >
                  Write your first blog! ✍️
                </button>
              </div>
            )}
          </div>
        )}

        {/* Create Blog Form Tab */}
        {activeTab === "add" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              ✍️ Create a New Blog
            </h2>

            {publishError && (
              <div className="mb-5 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {publishError}
              </div>
            )}

            <form onSubmit={handlePublish} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Blog Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition"
                    placeholder="Enter an engaging title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition appearance-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Image URL</label>
                <input
                  type="url"
                  name="coverImage"
                  value={formData.coverImage}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition resize-none"
                  placeholder="A brief summary for the blog card..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Blog Content <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows={10}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:bg-white outline-none transition resize-none font-mono text-sm"
                  placeholder="Write your amazing content here..."
                />
              </div>

              <div className="flex justify-end pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setActiveTab("saved")}
                  className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900 transition mr-4 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={publishing}
                  className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {publishing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      Publish Blog
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditModal(false)}
          onSave={handleProfileSave}
        />
      )}
    </div>
  );
};

export default Profile;
