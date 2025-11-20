import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img src={product.image} alt={product.name} className="product-card__image" />
      </div>
      <div className="product-card__body">
        <div className="product-card__series">{product.name}</div>
        <div className="product-card__desc">{product.desc}</div>
        <Link to={`/equipment/${product.id}`} className="btn product-card__btn">
          Оставить заявку
        </Link>
      </div>
    </article>
  )
}
