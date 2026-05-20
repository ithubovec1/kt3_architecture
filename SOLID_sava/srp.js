class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getProductInfo() {
    return `${this.name} - ${this.price} руб.`;
  }
}

class ProductStorage {
  save(product) {
    localStorage.setItem('product', JSON.stringify(product));
    console.log('Товар сохранен в localStorage');
  }
}

class ProductRenderer {
  renderToHTML(product) {
    return `<div class="product"><h3>${product.name}</h3><p>${product.price} руб.</p></div>`;
  }
}

const product = new Product('Ноутбук', 50000);
const storage = new ProductStorage();
const renderer = new ProductRenderer();

storage.save(product);
console.log(renderer.renderToHTML(product));