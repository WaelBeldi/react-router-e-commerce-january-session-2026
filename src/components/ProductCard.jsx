import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({product, addToCart}) => {
  return (
    <div className='product-card'>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <Link to={`/products/${product.id}`}>
        <button>View Details</button>
      </Link>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductCard