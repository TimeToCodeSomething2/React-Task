import { Link } from 'react-router-dom'

export default function EquipmentCard({ item }) {
  return (
    <Link to={`/equipment/${item.id}`} className="equipment-card">
      <img
        src={item.image_card}
        alt={item.name}
        className="equipment-card__image"
      />
      <h3 className="equipment-card__title">{item.name}</h3>
    </Link>
  )
}
