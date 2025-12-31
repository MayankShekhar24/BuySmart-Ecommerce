const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayProducts(list) {
    productList.innerHTML = "";

    list.forEach(product => {
        const div = document.createElement("div");
        div.className = "product-card";

        div.innerHTML = `
      <img src="${product.image}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <a href="product-details.html?id=${product.id}" class="btn">View</a>
    `;

        productList.appendChild(div);
    });
}

// Initial load
displayProducts(products);

// Search + Category Filter
function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filtered = products.filter(product => {
        const matchSearch = product.name.toLowerCase().includes(searchValue);
        const matchCategory =
            categoryValue === "All" || product.category === categoryValue;

        return matchSearch && matchCategory;
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
