import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Calculator from '../components/Calculator'

import { useEffect, useState } from 'react'

export default function EquipmentList() {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function load() {
      const res = await fetch('https://recensa.ru/api/equipments/')
      const data = await res.json()
      setItems(data)
    }
    load()
  }, [])

  return (
    <>
      <Hero
        title="Оборудование"
        subtitle="Комплексные вентиляционные установки для широкого спектра задач."
        buttonText="Оформить заказ"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Оборудование</h2>
          <div className="products-grid">
            {items.map(item => (
              <ProductCard
                key={item.id}
                product={{
                  id: item.id,
                  name: item.name,
                  desc: item.short_description,
                  image: item.image_card,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Calculator />
        </div>
      </section>
    </>
  )
}
