import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Hero from '../components/Hero'

export default function EquipmentDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [catalog, setCatalog] = useState([])

  useEffect(() => {
    async function load() {
      const res = await fetch(`https://recensa.ru/api/equipments/${id}/`)
      const data = await res.json()
      setItem(data)

      const listRes = await fetch('https://recensa.ru/api/equipments/')
      const listData = await listRes.json()
      setCatalog(listData)
    }
    load()
  }, [id])

  if (!item) return null

  return (
    <>
      <section className="product-hero">
        <div className="container product-hero__inner">
          <div className="product-hero__info">
            <div className="product-hero__series">Серия {item.name}</div>
            <h1 className="product-hero__title">{item.title || item.name}</h1>
            <p className="product-hero__text">{item.short_description}</p>
            <button className="btn">Оформить заказ</button>
          </div>
          <div className="product-hero__image-wrap">
            <img src={item.image_big} alt={item.name} className="product-hero__image" />
          </div>
        </div>
      </section>

      <section className="product-benefits">
        <div className="container product-benefits__inner">
          <div className="product-benefits__item">Высокая энергоэффективность</div>
          <div className="product-benefits__item">Гибкая комплектация</div>
          <div className="product-benefits__item">Сервис и сопровождение</div>
          <div className="product-benefits__item">Сертифицированное производство</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Каталог</h2>
          <div className="products-grid">
            {catalog.map(p => (
              <ProductCard
                key={p.id}
                product={{
                  id: p.id,
                  name: p.name,
                  desc: p.short_description,
                  image: p.image_card,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container product-check">
          <h3 className="product-check__title">
            Вы можете проверить статус своего заказа
          </h3>
          <div className="product-check__row">
            <input
              type="text"
              placeholder="Номер заказа"
              className="product-check__input"
            />
            <button className="btn product-check__btn">Проверить</button>
          </div>
        </div>
      </section>
    </>
  )
}
