function displayProducts() {
    fetch('api/get_products.php')
        .then(res => res.json())
        .then(products => {
            const productList = document.getElementById("product-list");
            productList.innerHTML = "";
            products.forEach(product => {
                const productCard = document.createElement("div");
                productCard.className = "product-card";
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <div class="price">${product.price} Price</div>
                    <div class="btn-group">
                        <button onclick="window.location.href='${product.link}'">Add to Cart</button>
                        <button onclick="window.location.href='${product.demo}'">Demo</button>
                    </div>
                `;
                productList.appendChild(productCard);
            });
        });
}
document.addEventListener("DOMContentLoaded", displayProducts);
