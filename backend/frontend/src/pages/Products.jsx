import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

export default function Products() {

    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        quantity: "",
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchProducts = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/products");

            setProducts(
                response.data.products || []
            );

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to load products."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const resetForm = () => {

        setForm({
            name: "",
            description: "",
            price: "",
            quantity: "",
        });

        setEditingId(null);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        try {

            setSaving(true);

            const data = {
                name: form.name,
                description: form.description,
                price: Number(form.price),
                quantity: Number(form.quantity),
            };

            if (editingId) {

                await api.put(
                    `/products/${editingId}`,
                    data
                );

                setSuccess(
                    "Product updated successfully."
                );

            } else {

                await api.post(
                    "/products",
                    data
                );

                setSuccess(
                    "Product created successfully."
                );
            }

            resetForm();

            await fetchProducts();

        } catch (error) {

            console.error(error);

            if (error.response?.data?.errors) {

                const errors =
                    error.response.data.errors;

                const firstError =
                    Object.values(errors)[0]?.[0];

                setError(
                    firstError ||
                    "Validation failed."
                );

            } else {

                setError(
                    error.response?.data?.message ||
                    "Something went wrong."
                );
            }

        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (product) => {

        setEditingId(product.id);

        setForm({
            name: product.name,
            description:
                product.description || "",
            price: product.price,
            quantity: product.quantity,
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {

            await api.delete(
                `/products/${id}`
            );

            setSuccess(
                "Product deleted successfully."
            );

            await fetchProducts();

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Failed to delete product."
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <main className="mx-auto max-w-7xl px-6 py-8">

                {/* Header */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Product Management
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Create, view, update and delete your products.
                    </p>

                </div>

                {/* Alerts */}

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
                        {error}

                        <button
                            onClick={() => setError("")}
                            className="float-right font-bold"
                        >
                            ×
                        </button>
                    </div>
                )}

                {success && (
                    <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-green-700">
                        {success}

                        <button
                            onClick={() => setSuccess("")}
                            className="float-right font-bold"
                        >
                            ×
                        </button>
                    </div>
                )}

                {/* Statistics */}

                <div className="mb-8 grid gap-5 sm:grid-cols-3">

                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

                        <p className="text-sm font-medium text-gray-500">
                            Total Products
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {products.length}
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

                        <p className="text-sm font-medium text-gray-500">
                            Total Stock
                        </p>

                        <p className="mt-2 text-3xl font-bold text-blue-600">
                            {products.reduce(
                                (total, product) =>
                                    total +
                                    Number(product.quantity),
                                0
                            )}
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

                        <p className="text-sm font-medium text-gray-500">
                            Inventory Value
                        </p>

                        <p className="mt-2 text-3xl font-bold text-indigo-600">
                            Rs.{" "}
                            {products
                                .reduce(
                                    (total, product) =>
                                        total +
                                        Number(product.price) *
                                        Number(product.quantity),
                                    0
                                )
                                .toLocaleString()}
                        </p>

                    </div>

                </div>

                {/* Add/Edit Form */}

                <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">

                    <div className="mb-6 flex items-center justify-between">

                        <div>

                            <h2 className="text-xl font-bold text-gray-900">
                                {editingId
                                    ? "Edit Product"
                                    : "Add New Product"}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                {editingId
                                    ? "Update product information."
                                    : "Enter product information below."}
                            </p>

                        </div>

                        {editingId && (
                            <button
                                onClick={resetForm}
                                className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid gap-5 md:grid-cols-2"
                    >

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Product Name
                            </label>

                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. Wireless Keyboard"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Price
                            </label>

                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Quantity
                            </label>

                            <input
                                type="number"
                                min="0"
                                name="quantity"
                                value={form.quantity}
                                onChange={handleChange}
                                placeholder="0"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Description
                            </label>

                            <input
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Short product description"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            />

                        </div>

                        <div className="md:col-span-2">

                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Product"
                                        : "Add Product"}
                            </button>

                        </div>

                    </form>

                </div>

                {/* Products */}

                <div className="rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">

                    <div className="border-b border-gray-100 px-6 py-5">

                        <h2 className="text-xl font-bold text-gray-900">
                            Products
                        </h2>

                    </div>

                    {loading ? (

                        <div className="p-12 text-center">

                            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>

                            <p className="mt-4 text-gray-500">
                                Loading products...
                            </p>

                        </div>

                    ) : products.length === 0 ? (

                        <div className="p-12 text-center">

                            <div className="text-5xl">
                                📦
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-800">
                                No products yet
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Add your first product using the form above.
                            </p>

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50">

                                    <tr>

                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Product
                                        </th>

                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Description
                                        </th>

                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Price
                                        </th>

                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Quantity
                                        </th>

                                        <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {products.map(
                                        (product) => (

                                            <tr
                                                key={product.id}
                                                className="transition hover:bg-gray-50"
                                            >

                                                <td className="px-6 py-5">

                                                    <div className="flex items-center gap-3">

                                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-600">
                                                            {product.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase()}
                                                        </div>

                                                        <div>

                                                            <p className="font-semibold text-gray-900">
                                                                {product.name}
                                                            </p>

                                                            <p className="text-xs text-gray-400">
                                                                #{product.id}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>

                                                <td className="max-w-xs px-6 py-5 text-sm text-gray-500">
                                                    {product.description ||
                                                        "No description"}
                                                </td>

                                                <td className="px-6 py-5 font-semibold text-gray-800">
                                                    Rs.{" "}
                                                    {Number(
                                                        product.price
                                                    ).toLocaleString()}
                                                </td>

                                                <td className="px-6 py-5">

                                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                                                        {product.quantity}
                                                    </span>

                                                </td>

                                                <td className="px-6 py-5">

                                                    <div className="flex justify-end gap-2">

                                                        <button
                                                            onClick={() =>
                                                                handleEdit(
                                                                    product
                                                                )
                                                            }
                                                            className="rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-100"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(
                                                                    product.id
                                                                )
                                                            }
                                                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </main>

        </div>
    );
}