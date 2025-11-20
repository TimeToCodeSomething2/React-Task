export default function AdminOrders() {
  const orders = [
    { id: 25426, date: '12.12.2024', client: 'Kavin', status: 'Доставлен', sum: '200.00 ₽' },
    { id: 25425, date: '12.12.2024', client: 'Kamael', status: 'Отменён', sum: '200.00 ₽' },
    // ...
  ]

  return (
    <section className="cabinet">
      <div className="container cabinet__inner">
        <aside className="cabinet__menu">
          <div className="cabinet__menu-item cabinet__menu-item--active">Заказы</div>
          <div className="cabinet__menu-item">Продукция</div>
          <div className="cabinet__menu-item">Категории</div>
          <div className="cabinet__menu-item cabinet__menu-item--exit">Выйти</div>
        </aside>

        <div className="cabinet__content">
          <h2 className="cabinet__title">Все заказы</h2>
          <table className="table table--admin">
            <thead>
            <tr>
              <th></th>
              <th>Заказ</th>
              <th>Номер</th>
              <th>Дата</th>
              <th>Клиент</th>
              <th>Статус</th>
              <th>Сумма</th>
            </tr>
            </thead>
            <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td><input type="checkbox" /></td>
                <td>Lorem ipsum</td>
                <td>{o.id}</td>
                <td>{o.date}</td>
                <td>{o.client}</td>
                <td className={o.status === 'Доставлен'
                  ? 'table__status table__status--green'
                  : 'table__status table__status--red'}>
                  {o.status}
                </td>
                <td>{o.sum}</td>
              </tr>
            ))}
            </tbody>
          </table>

          <div className="admin-actions">
            <button className="btn btn--outline">Выгрузить в Excel</button>
            <button className="btn">Загрузить данные</button>
          </div>
        </div>
      </div>
    </section>
  )
}
