import { useState } from 'react'

export default function Calculator() {
  const [rate, setRate] = useState(2.0)
  const [area, setArea] = useState(50)
  const [height, setHeight] = useState(2.75)

  const result = Math.round(rate * area * height)

  return (
    <div className="calc">
      <h3 className="calc__title">
        Рассчитайте производительность оборудования самостоятельно
      </h3>
      <p className="calc__text">
        Предварительный расчёт для ориентировочного подбора оборудования.
      </p>

      <div className="calc__body">
        <div className="calc__controls">
          <div className="calc__group">
            <label className="calc__label">Кратность воздухообмена</label>
            <input
              type="number"
              className="calc__input"
              value={rate}
              onChange={e => setRate(Number(e.target.value))}
            />
          </div>
          <div className="calc__group">
            <label className="calc__label">Площадь помещения, м²</label>
            <input
              type="number"
              className="calc__input"
              value={area}
              onChange={e => setArea(Number(e.target.value))}
            />
          </div>
          <div className="calc__group">
            <label className="calc__label">Высота потолка, м</label>
            <input
              type="number"
              className="calc__input"
              value={height}
              onChange={e => setHeight(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="calc__result">
          <span className="calc__caption">Производительность</span>
          <span className="calc__value">{result} м³/ч</span>
          <button className="btn calc__btn">Оформить заказ</button>
        </div>
      </div>
    </div>
  )
}
