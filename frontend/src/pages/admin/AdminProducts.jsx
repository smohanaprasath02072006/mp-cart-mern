import { useState, useEffect } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/productApi";

const EMPTY = { name: "", price: "", description: "", brand: "", category: "", countInStock: "" };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [addForm, setAddForm] = useState(EMPTY);
  const [editForm, setEditForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  const [addImageFile, setAddImageFile] = useState(null);
  const [addImagePreview, setAddImagePreview] = useState(null);

  const [editImageFile, setEditImageFile] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(null);
  const [editImageChanged, setEditImageChanged] = useState(false);

  const [addError, setAddError] = useState("");
  const [editError, setEditError] = useState("");
  const [addLoading, setAddLoading] = useState(false);
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  const closeAdd = () => {
    setShowAdd(false);
    setAddError("");
    setAddForm(EMPTY);
    setAddImageFile(null);
    setAddImagePreview(null);
  };

  const closeEdit = () => {
    setShowEdit(false);
    setEditError("");
    setEditForm(EMPTY);
    setEditingId(null);
    setEditingProduct(null);
    setEditImageFile(null);
    setEditImagePreview(null);
    setEditImageChanged(false);
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!addImageFile) { setAddError("Please select a product image."); return; }
    setAddLoading(true);
    try {
      const fd = new FormData();
      Object.entries(addForm).forEach(([k, v]) => fd.append(k, v));
      fd.append("image", addImageFile);
      const created = await createProduct(fd);
      if (created._id) { setProducts([created, ...products]); closeAdd(); }
      else setAddError(created.message || "Failed to create product.");
    } catch { setAddError("Something went wrong."); }
    finally { setAddLoading(false); }
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setEditingProduct(p);
    setEditForm({
      name: p.name || "",
      price: p.price || "",
      description: p.description || "",
      brand: p.brand || "",
      category: p.category || "",
      countInStock: p.countInStock || "",
    });
    setEditImageFile(null);
    setEditImagePreview(null);
    setEditImageChanged(false);
    setEditError("");
    setShowEdit(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      let updated;
      if (editImageChanged && editImageFile) {
        const fd = new FormData();
        Object.entries(editForm).forEach(([k, v]) => fd.append(k, v));
        fd.append("image", editImageFile);
        updated = await updateProduct(editingId, fd);
      } else {
        updated = await updateProduct(editingId, {
          ...editForm,
          price: Number(editForm.price),
          countInStock: Number(editForm.countInStock),
        });
      }
      if (updated._id) {
        setProducts(products.map((p) => (p._id === editingId ? updated : p)));
        closeEdit();
      } else {
        setEditError(updated.message || "Failed to update.");
      }
    } catch { setEditError("Something went wrong."); }
    finally { setEditLoading(false); }
  };

  const deleteHandler = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await deleteProduct(id);
    setProducts(products.filter((p) => p._id !== id));
  };

  const inputCls =
    "w-full border-2 border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4f46e5] transition-all";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-[#1e3a5f]">Products</h1>
            <p className="text-sm text-gray-400">{products.length} total products</p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="bg-[#4f46e5] hover:bg-indigo-700 text-white font-black px-5 py-2.5 rounded-xl transition-colors shadow-lg shadow-indigo-100 flex items-center gap-2"
          >
            + Add Product
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          {loading ? (
            <div className="p-10 text-center text-gray-400">Loading...</div>
          ) : products.length === 0 ? (
            <div className="p-16 text-center">
              <div className="text-5xl mb-3">📦</div>
              <p className="text-gray-400">No products yet.</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1e3a5f] text-white text-left">
                  {["Image", "Name", "Price", "Brand", "Category", "Stock", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-4 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-indigo-50/30 transition-colors">
                    <td className="px-5 py-3">
                      <img
                        src={`http://localhost:5000/uploads/${p.image}`}
                        alt={p.name}
                        className="w-12 h-12 object-cover rounded-xl border-2 border-gray-100"
                        onError={(e) => (e.target.src = "https://via.placeholder.com/48")}
                      />
                    </td>
                    <td className="px-5 py-3 font-bold text-[#1e3a5f] max-w-xs truncate">{p.name}</td>
                    <td className="px-5 py-3 font-black text-[#4f46e5]">₹{p.price?.toLocaleString()}</td>
                    <td className="px-5 py-3 text-gray-500">{p.brand || "—"}</td>
                    <td className="px-5 py-3 text-gray-500">{p.category || "—"}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          p.countInStock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                        }`}
                      >
                        {p.countInStock > 0 ? `${p.countInStock} in stock` : "Out of stock"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(p)}
                          className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteHandler(p._id)}
                          className="bg-red-50 text-red-500 hover:bg-red-100 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-black text-[#1e3a5f]">Add New Product</h2>
              <button onClick={closeAdd} className="text-gray-400 hover:text-gray-700 text-2xl font-bold">×</button>
            </div>
            <form onSubmit={handleAddSubmit} className="px-6 py-5 space-y-4">
              {addError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">{addError}</div>
              )}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Product Image *</label>
                <div
                  onClick={() => document.getElementById("addImg").click()}
                  className="border-2 border-dashed border-gray-200 hover:border-[#4f46e5] rounded-2xl p-5 text-center cursor-pointer transition-colors"
                >
                  {addImagePreview ? (
                    <img src={addImagePreview} alt="Preview" className="mx-auto h-32 object-contain rounded-xl" />
                  ) : (
                    <div className="text-gray-400 py-4">
                      <div className="text-4xl mb-2">📷</div>
                      <p className="text-sm font-medium">Click to upload image</p>
                    </div>
                  )}
                </div>
                <input
                  id="addImg"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files[0];
                    if (f) { setAddImageFile(f); setAddImagePreview(URL.createObjectURL(f)); }
                  }}
                  className="hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Name *</label>
                <input className={inputCls} placeholder="Product name" value={addForm.name}
                  onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Price (₹) *</label>
                  <input className={inputCls} type="number" min="0" placeholder="999" value={addForm.price}
                    onChange={(e) => setAddForm({ ...addForm, price: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Stock *</label>
                  <input className={inputCls} type="number" min="0" placeholder="10" value={addForm.countInStock}
                    onChange={(e) => setAddForm({ ...addForm, countInStock: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Brand</label>
                  <input className={inputCls} placeholder="e.g. Apple" value={addForm.brand}
                    onChange={(e) => setAddForm({ ...addForm, brand: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Category</label>
                  <input className={inputCls} placeholder="e.g. Electronics" value={addForm.category}
                    onChange={(e) => setAddForm({ ...addForm, category: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Description</label>
                <textarea className={inputCls + " resize-none"} rows={3} placeholder="Short description..."
                  value={addForm.description} onChange={(e) => setAddForm({ ...addForm, description: e.target.value })} />
              </div>
              <button type="submit" disabled={addLoading}
                className="w-full bg-[#4f46e5] hover:bg-indigo-700 disabled:opacity-60 text-white font-black py-3.5 rounded-xl transition-colors shadow-lg">
                {addLoading ? "Creating..." : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showEdit && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-black text-[#1e3a5f]">Edit Product</h2>
              <button onClick={closeEdit} className="text-gray-400 hover:text-gray-700 text-2xl font-bold">×</button>
            </div>
            <form onSubmit={handleEditSubmit} className="px-6 py-5 space-y-4">
              {editError && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">{editError}</div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">
                  Product Image <span className="text-gray-400 normal-case font-normal">(click to change)</span>
                </label>
                <div
                  onClick={() => document.getElementById("editImg").click()}
                  className="border-2 border-dashed border-gray-200 hover:border-[#4f46e5] rounded-2xl p-4 text-center cursor-pointer transition-colors relative group"
                >
                  {editImagePreview ? (
                    <div className="relative">
                      <img src={editImagePreview} alt="New preview" className="mx-auto h-28 object-contain rounded-xl" />
                      <span className="absolute top-1 right-1 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">New</span>
                    </div>
                  ) : editingProduct?.image ? (
                    <div className="relative">
                      <img
                        src={`http://localhost:5000/uploads/${editingProduct.image}`}
                        alt="Current"
                        className="mx-auto h-28 object-contain rounded-xl opacity-80 group-hover:opacity-60 transition-opacity"
                        onError={(e) => (e.target.src = "https://via.placeholder.com/120")}
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="bg-[#4f46e5] text-white text-xs font-bold px-3 py-1.5 rounded-full">📷 Change Image</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-gray-400 py-4">
                      <div className="text-4xl mb-2">📷</div>
                      <p className="text-sm font-medium">Click to upload image</p>
                    </div>
                  )}
                </div>
                <input
                  id="editImg"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files[0];
                    if (f) {
                      setEditImageFile(f);
                      setEditImagePreview(URL.createObjectURL(f));
                      setEditImageChanged(true);
                    }
                  }}
                  className="hidden"
                />
                {editImageChanged && (
                  <p className="text-xs text-green-600 font-semibold mt-1">✓ New image selected — will be uploaded on save</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Name *</label>
                <input className={inputCls} value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Price (₹) *</label>
                  <input className={inputCls} type="number" min="0" value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Stock *</label>
                  <input className={inputCls} type="number" min="0" value={editForm.countInStock}
                    onChange={(e) => setEditForm({ ...editForm, countInStock: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Brand</label>
                  <input className={inputCls} value={editForm.brand}
                    onChange={(e) => setEditForm({ ...editForm, brand: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Category</label>
                  <input className={inputCls} value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Description</label>
                <textarea className={inputCls + " resize-none"} rows={3} value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
              </div>
              <button type="submit" disabled={editLoading}
                className="w-full bg-[#1e3a5f] hover:bg-[#162d4a] disabled:opacity-60 text-white font-black py-3.5 rounded-xl transition-colors">
                {editLoading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;