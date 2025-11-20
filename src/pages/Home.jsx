import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Calculator from "../components/Calculator";
import ObjectsMap from "../components/ObjectsMap";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("https://recensa.ru/api/equipments/");
        if (!res.ok) {
          throw new Error("Ошибка загрузки: " + res.status);
        }
        const data = await res.json();
        setItems(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <>
      <Hero
        title="ПРОИЗВОДСТВО И ПОСТАВКА ВЕНТИЛЯЦИОННОГО ОБОРУДОВАНИЯ"
        subtitle="Высококлассные установки для объектов любой сложности. Собственное производство и инженерная поддержка."
        buttonText="Оформить заказ"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Оборудование</h2>

          {loading && <p>Загружаем оборудование...</p>}
          {error && (
            <p style={{ color: "red" }}>Ошибка при загрузке: {error}</p>
          )}

          {!loading && !error && (
            <div className="products-grid">
              {items.slice(0, 6).map((item) => (
                <ProductCard
                  key={item.id}
                  product={{
                    id: item.id,
                    name: item.name,
                    desc: item.short_description,
                    image: item.image_card, // URL картинки из API
                  }}
                />
              ))}
            </div>
          )}

          <div className="section__bottom-center">
            <button className="btn btn--outline section__btn">
              Смотреть все
            </button>
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Calculator />
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <h2 className="section-title section-title--light">Наши объекты</h2>
          <ObjectsMap />
        </div>
      </section>
    </>
  );
}
