
import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "High performance laptop",
      price: 7500,
      image: "https://placehold.co/200x150"
    },
    {
      id: 2,
      name: "Smartphone",
      description: "Modern smartphone",
      price: 3000,
      image: "https://placehold.co/200x150"
    },
    {
      id: 3,
      name: "Headphones",
      description: "Wireless headphones",
      price: 500,
      image: "https://placehold.co/200x150"
    }
  ];

  return (
    <section className="product-list">
      <h2>Our Products</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </section>
  );
}

export default ProductList;
