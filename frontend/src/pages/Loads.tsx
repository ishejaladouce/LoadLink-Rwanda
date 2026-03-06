import LoadCard from '../components/LoadCard'
import LoadForm from '../components/LoadForm'

export default function Loads() {
  const sampleLoads = [
    { origin: 'Kigali', destination: 'Muhanga', date: '2025-03-10', price: '50,000 RWF' },
    { origin: 'Huye', destination: 'Kigali', date: '2025-03-12', price: '80,000 RWF' },
  ]

  return (
    <div>
      <h1>Loads</h1>
      <LoadForm />
      <h2>Available loads</h2>
      {sampleLoads.map((load, i) => (
        <LoadCard key={i} {...load} />
      ))}
    </div>
  )
}
