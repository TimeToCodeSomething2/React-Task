export default function OrdersHistory() {
  const orders = [
    { id: '849234', name: 'Product name', date: '20.09.2022', sum: '22 500 ₽', status: 'Оплачен' },
    { id: '835012', name: 'Product name', date: '03.11.2021', sum: '15 000 ₽', status: 'Доставлен' },
  ]

  return (
    <section className="cabinet">
      <div className="container cabinet__inner">
        <aside className="cabinet__menu">
          <div className="cabinet__menu-item cabinet__menu-item--active">Основное</div>
          <div className="cabinet__menu-item">Данные</div>
          <div className="cabinet__menu-item">История заказов</div>
          <div className="cabinet__menu-item cabinet__menu-item--exit">Выйти</div>
        </aside>

        <div className="cabinet__content">
          <h2 className="cabinet__title">Недавние заказы</h2>
          <table className="table">
            <thead>
            <tr>
              <th>Номер</th>
              <th>Заказ</th>
              <th>Дата</th>
              <th>Сумма</th>
              <th>Статус</th>
            </tr>
            </thead>
            <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.name}</td>
                <td>{o.date}</td>
                <td>{o.sum}</td>
                <td className="table__status table__status--green">{o.status}</td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
