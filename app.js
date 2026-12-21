const products = [
    { id: , name: "T-Shirt", price: "$.", image: "data:image/jpeg;base,/j/AAQSkZJRgABAQEASABIAAD/..." },
    { id: , name: "Hoodie", price: "$.", image: "data:image/jpeg;base,/j/AAQSkZJRgABAQEASABIAAD/..." },
    { id: , name: "Hat", price: "$.", image: "data:image/jpeg;base,/j/AAQSkZJRgABAQEASABIAAD/..." },
    { id: , name: "Mug", price: "$.", image: "data:image/jpeg;base,/j/AAQSkZJRgABAQEASABIAAD/..." },
    { id: , name: "Phone Case", price: "$.", image: "data:image/jpeg;base,/j/AAQSkZJRgABAQEASABIAAD/..." }
];

const productsList = document.querySelector(".products");

products.forEach(product => {
    const productElement = document.createElement("div");
    productElement.classList.add("product");
    productElement.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h>${product.name}</h>
        <p>Price: $${product.price}</p>
        <button class="buy-now">Buy Now</button>
    `;
    productElement.querySelector(".buy-now").addEventListener("click", () => {
        console.log(`You bought ${product.name} for $${product.price}`);
    });
    productsList.appendChild(productElement);
});