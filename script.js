const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar && nav) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

const products = document.querySelectorAll('.pro');

products.forEach(product => {
 product.addEventListener('click', function(e){

   if(e.target.closest('.cart')) return;

   let productImage = this.querySelector('img').src;

   localStorage.setItem("selectedProductImage", productImage);

   window.location.href="sproduct.html";

 });
});