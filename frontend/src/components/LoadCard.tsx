type LoadCardProps = {
  origin: string
  destination: string
  date: string
  price: string
}

export default function LoadCard(props: LoadCardProps) {
  const { origin, destination, date, price } = props
  return (
    <div className="load-card">
      <p>{origin} to {destination}</p>
      <p>Date: {date}</p>
      <p>Price: {price}</p>
    </div>
  )
}
