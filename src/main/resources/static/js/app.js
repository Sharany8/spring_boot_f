const API = "/api/v1/products";

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("productForm").addEventListener("submit", saveProduct);
    document.getElementById("resetBtn").addEventListener("click", resetForm);
    loadProducts();
});

async function loadProducts() {
    try {
        const response = await fetch(API);
        if (!response.ok) throw new Error("Unable to load products");
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        showAlert(error.message, "danger");
    }
}

async function saveProduct(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("category").value;
    const price = Number(document.getElementById("price").value);
    const quantity = Number(document.getElementById("quantity").value);
    const id = document.getElementById("productId").value;

    if (!name || !category) {
        showAlert("Product name and category are required.", "warning");
        return;
    }
    if (price <= 0 || !Number.isFinite(price)) {
        showAlert("Price must be greater than 0.", "warning");
        return;
    }
    if (quantity < 0 || !Number.isInteger(quantity)) {
        showAlert("Quantity must be a whole number and cannot be negative.", "warning");
        return;
    }

    const payload = { productName: name, category, price, quantity };
    const method = id ? "PUT" : "POST";
    const url = id ? `${API}/${id}` : API;

    try {
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.error || error.message || "Save failed");
        }

        showAlert(id ? "Product updated successfully." : "Product added successfully.", "success");
        resetForm();
        await loadProducts();
    } catch (error) {
        showAlert(error.message, "danger");
    }
}

function renderProducts(products) {
    const tbody = document.getElementById("productTable");
    tbody.innerHTML = "";
    document.getElementById("countText").textContent =
        `${products.length} product${products.length === 1 ? "" : "s"}`;
    document.getElementById("emptyState").classList.toggle("d-none", products.length !== 0);

    products.forEach(p => {
        const tr = document.createElement("tr");
        const stockBadge = p.quantity === 0
            ? '<span class="badge bg-danger">Out of stock</span>'
            : p.quantity < 10
                ? '<span class="badge bg-warning text-dark">Low stock</span>'
                : '<span class="badge bg-success">Available</span>';

        tr.innerHTML = `
            <td>${p.productId}</td>
            <td class="fw-semibold">${escapeHtml(p.productName)}</td>
            <td>${escapeHtml(p.category)}</td>
            <td>₹${Number(p.price).toFixed(2)}</td>
            <td>${p.quantity}</td>
            <td>${stockBadge}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick='editProduct(${JSON.stringify(p)})'>Edit</button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${p.productId})">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
}

function editProduct(p) {
    document.getElementById("productId").value = p.productId;
    document.getElementById("productName").value = p.productName;
    document.getElementById("category").value = p.category;
    document.getElementById("price").value = p.price;
    document.getElementById("quantity").value = p.quantity;
    document.getElementById("formTitle").textContent = "Edit Product";
    document.getElementById("saveBtn").textContent = "Update Product";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
        const response = await fetch(`${API}/${id}`, { method: "DELETE" });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.error || "Delete failed");
        }
        showAlert("Product deleted successfully.", "success");
        await loadProducts();
    } catch (error) {
        showAlert(error.message, "danger");
    }
}

async function filterByCategory() {
    const category = document.getElementById("filterCategory").value;
    if (!category) {
        showAlert("Select a category.", "warning");
        return;
    }

    const params = new URLSearchParams({ category });
    await loadReport(`${API}/reports/category?${params.toString()}`, "Category report loaded.");
}

async function topStock() {
    const limit = document.getElementById("topLimit").value;
    const params = new URLSearchParams({ limit });
    await loadReport(`${API}/reports/top-stock?${params.toString()}`, "Top-stock report loaded.");
}

async function loadReport(url, message) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.error || "Report request failed");
        }
        const products = await response.json();
        renderProducts(products);
        showAlert(message, "info");
    } catch (error) {
        showAlert(error.message, "danger");
    }
}

function resetForm() {
    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";
    document.getElementById("formTitle").textContent = "Add Product";
    document.getElementById("saveBtn").textContent = "Add Product";
}

function showAlert(message, type) {
    const box = document.getElementById("alertBox");
    box.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
