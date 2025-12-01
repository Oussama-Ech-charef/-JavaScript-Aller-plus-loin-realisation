
let container = document.getElementById("products");
let searchInput = document.getElementById("search");

fetch('https://dummyjson.com/products')
.then(response => response.json())
.then(data => {

    function add_products(list = data.products){
        container.innerHTML = "";
        list.forEach(element => {
            container.innerHTML += `
            <div class="card">
            <img src="${element.images[0]}">
            <h3>${element.title}</h3>
            <p>${element.price} €</p>
            </div>
            `;
        });
    }
    console.log(data);

    add_products();

    searchInput.addEventListener("input", () => {
        let filter = data.products.filter(p =>
            p.title.toLowerCase().includes(searchInput.value.trim().toLowerCase())
        );
        add_products(filter);
    });
})

.catch(error => {
    console.log("you have", error);
    
});



 