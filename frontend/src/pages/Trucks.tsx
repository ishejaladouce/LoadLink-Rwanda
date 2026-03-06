import TruckCard from '../components/TruckCard'
import TruckForm from '../components/TruckForm'

export default function Trucks() {
  const sampleTrucks = [
    { capacity: '5 tons', location: 'Kigali', owner: 'Jean' },
    { capacity: '10 tons', location: 'Muhanga', owner: 'Marie' },
  ]

  return (
    <div>
      <h1>Trucks</h1>
      <TruckForm />
      <h2>Available trucks</h2>
      {sampleTrucks.map((truck, i) => (
        <TruckCard key={i} {...truck} />
      ))}
    </div>
  )
}
