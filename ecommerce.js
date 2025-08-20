let products = [];
function fetchData() {
  fetch("https://dummyjson.com/products")
    .then((res) => {
      console.log(res);
      return res.json();
    })
    .then((val) => {
      products = val.products;
      console.log(products)
      localStorage.setItem("products", JSON.stringify(val.products));
      fetchProduct(products);
    });
  }
  function fetchProduct(product) {
    let output = "";
    product.map((v) => {
    // let price = Math.ceil(v.price * 80 );
    output += `
    <div id="page1">
    <div id="container">
    <img src="${v.thumbnail}"/>
    <p><b> ${v.title}</b></p>
                <p>Brand: ${v.brand}</p>
                <p>Price: $${v.price}</p>
                <p>Rating: ${v.rating} ☆☆☆</p>
                <div id="btns">
                <div id="btnn"><button id="btn"><i id="addCard" class="fa-solid fa-cart-shopping"></i> Add Card</button></div>
                    <div id="view"><button id="view" onClick="viewMore(${v.id})">View More</button></div>
                </div>
            </div>
            </div>    
            `;
  });
  
  document.getElementById("box").innerHTML = output;
}

let searchProduct = document.getElementById("searchProduct")

  searchProduct.addEventListener("input", function searchItems(event) {
      let searchTerm = event.target.value.toLowerCase();
      let filterProduct = products.filter((val) => {
        return (
          val.title.toLowerCase().includes(searchTerm) ||
          val.category.toLowerCase().includes(searchTerm)
        );
      });
      fetchProduct(filterProduct);
    });

function viewMore(productId) {
  localStorage.setItem("productId", productId);
  window.location.href = "./view.html";
}

fetchData();




