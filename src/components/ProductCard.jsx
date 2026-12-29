function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <span>{product.price} DH</span>

      <button type="button">
        View Details
      </button>
    </div>
  );
}

export default ProductCard;