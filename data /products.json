let PRODUCTS = [];
let CATEGORIES = [];

fetch('data/products.json')
  .then(res => res.json())
  .then(data => {
    PRODUCTS = data.items || [];
    CATEGORIES = data.categories || [];
    if (typeof App !== 'undefined' && document.getElementById('main')) {
      App.renderPage();
    }
  });
