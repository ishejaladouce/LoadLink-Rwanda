import { useParams } from 'react-router-dom'

export default function Shipment() {
  const { id } = useParams()
  return (
    <div>
      <h1>Shipment {id}</h1>
      <p>Tracking and status</p>
    </div>
  )
}
