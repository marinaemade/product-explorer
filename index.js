let mainDiv = document.querySelector('.row');
let prevBtn = document.querySelector('.prevBtn');
let nextBtn = document.querySelector('.nextBtn');
let input = document.querySelector('input');
let searchBtn = document.querySelector('.search');
let search= "";
let page = 0;
const displayedItems = 8;

function getProducts() {
  let skipped = page*displayedItems;

  let url;
  if (search) {
    url = `https://dummyjson.com/products/search?q=${search}&limit=${displayedItems}&skip=${skipped}`;
  } else {
    url = `https://dummyjson.com/products?limit=${displayedItems}&skip=${skipped}`;
  }

  fetch(url)
  .then(res => res.json())
  .then(data =>{
    mainDiv.innerHTML = ""; // clear old cards
    data.products.forEach(product => {
      let col = document.createElement('div');
      col.setAttribute('class','col');
      col.innerHTML= `<div class="card h-100">
                <img src="${product.thumbnail}" class="card-img-top" alt="">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">$${product.price}</p>
                    <button class="btn border-black view-btn">View Details</button> 
                </div>
            </div>`;
            
      col.querySelector('.view-btn').addEventListener("click", ()=> {
        showDetails(product);
      });
      mainDiv.append(col);
    });
  });
}

//Load items at start
getProducts();

prevBtn.addEventListener('click',()=>{
  if (page>0) {
    page--;
    getProducts();
  }
});

nextBtn.addEventListener('click',()=>{
  page++;
  getProducts();
});

searchBtn.addEventListener('click',()=>{
  page = 0;
  search = input.value;
  getProducts();
});

function showDetails(product){

  document.getElementById("modalTitle").innerText = product.title;

  document.getElementById("modalBody").innerHTML = `
    <div class="text-center">

      <img src="${product.thumbnail}" 
           class="img-fluid rounded mb-3"
           style="max-height:250px; object-fit:contain;">

      <h4 class="fw-bold mb-3">$${product.price}</h4>

      <p class="badge bg-warning text-dark mb-3">
        ⭐ ${product.rating}
      </p>

      <p class="text-muted px-3">
        ${product.description}
      </p>

    </div>
  `;

  let modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
}