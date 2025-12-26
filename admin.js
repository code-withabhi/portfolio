function displayProducts() {
    fetch('api/get_products.php')
        .then(res => res.json())
        .then(products => {
            const productList = document.getElementById("product-list");
            productList.innerHTML = "";
            products.forEach(product => {
                const card = document.createElement("div");
                card.className = "product-card";
                card.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="info">
                        <h2>${product.name}</h2>
                        <p>${product.description}</p>
                        <div class="price"><b>Price:</b> ${product.price}</div>
                        <div><b>Demo:</b> <a href="${product.demo}" target="_blank">${product.demo}</a></div>
                        <div><b>Link:</b> <a href="${product.link}" target="_blank">${product.link}</a></div>
                    </div>
                    <div class="actions">
                        <button onclick="editProduct(${product.id})">Edit</button>
                    </div>
                `;
                productList.appendChild(card);
            });
        });
}

function editProduct(id) {
    fetch('api/get_products.php')
        .then(res => res.json())
        .then(products => {
            const product = products.find(p => p.id == id);
            if (!product) return alert("Product not found!");
            // Switch to Add Product tab
            document.getElementById('addBtn').click();
            // Fill the form
            const form = document.getElementById('productForm');
            form.name.value = product.name;
            form.description.value = product.description;
            form.image.value = product.image;
            form.price.value = product.price;
            form.demo.value = product.demo;
            form.link.value = product.link;
            form.dataset.editId = id;
            form.querySelector('button').textContent = "Update Product";
        });
}

document.getElementById('productForm').onsubmit = function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    let url = 'api/add_product.php';
    if (this.dataset.editId) {
        formData.append('id', this.dataset.editId);
        url = 'api/edit_product.php';
    }
    fetch(url, { method: 'POST', body: formData })
        .then(res => res.text())
        .then(msg => {
            alert(msg === "success" ? (this.dataset.editId ? "Product updated!" : "Product added!") : "Error!");
            if(msg === "success") {
                this.reset();
                this.querySelector('button').textContent = "Add Product";
                delete this.dataset.editId;
                displayProducts();
            }
        });
};

// Show products when switching to view tab
if (document.getElementById('viewProductSection')) {
    displayProducts();
}