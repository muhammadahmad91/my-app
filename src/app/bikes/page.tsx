import BikeCard from '@/components/BikeCard'

export default function Bikes() {
  const bikes = [
    {
      name: 'Honda 125',
      price: 'PKR 2.5 Lac',
      images: ['/bikes/bike1/1.jpg', '/bikes/bike1/2.jpg', '/bikes/bike1/3.jpg', '/bikes/bike1/4.jpg'],
    },
    {
      name: 'Yamaha YBR',
      price: 'PKR 4 Lac',
      images: ['/bikes/bike2/1.jpg', '/bikes/bike2/2.jpg', '/bikes/bike2/3.jpg', '/bikes/bike2/4.jpg'],
    },
    {
      name: 'Suzuki GS 150',
      price: 'PKR 3.2 Lac',
      images: ['/bikes/bike1/1.jpg', '/bikes/bike1/2.jpg', '/bikes/bike1/3.jpg', '/bikes/bike1/4.jpg'],
    },
    {
      name: 'Honda CG 125 SE',
      price: 'PKR 2.8 Lac',
      images: ['/bikes/bike2/1.jpg', '/bikes/bike2/2.jpg', '/bikes/bike2/3.jpg', '/bikes/bike2/4.jpg'],
    },
    {
      name: 'Yamaha R15',
      price: 'PKR 8.5 Lac',
      images: ['/bikes/bike1/1.jpg', '/bikes/bike1/2.jpg', '/bikes/bike1/3.jpg', '/bikes/bike1/4.jpg'],
    },
    {
      name: 'Kawasaki Ninja 250',
      price: 'PKR 18 Lac',
      images: ['/bikes/bike2/1.jpg', '/bikes/bike2/2.jpg', '/bikes/bike2/3.jpg', '/bikes/bike2/4.jpg'],
    },
    {
      name: 'Suzuki Raider 110',
      price: 'PKR 2.1 Lac',
      images: ['/bikes/bike1/1.jpg', '/bikes/bike1/2.jpg', '/bikes/bike1/3.jpg', '/bikes/bike1/4.jpg'],
    },
    {
      name: 'Honda CD 70',
      price: 'PKR 1.6 Lac',
      images: ['/bikes/bike2/1.jpg', '/bikes/bike2/2.jpg', '/bikes/bike2/3.jpg', '/bikes/bike2/4.jpg'],
    },
    {
      name: 'Benelli 150S',
      price: 'PKR 5.5 Lac',
      images: ['/bikes/bike1/1.jpg', '/bikes/bike1/2.jpg', '/bikes/bike1/3.jpg', '/bikes/bike1/4.jpg'],
    },
    {
      name: 'Road Prince 70cc',
      price: 'PKR 1.3 Lac',
      images: ['/bikes/bike2/1.jpg', '/bikes/bike2/2.jpg', '/bikes/bike2/3.jpg', '/bikes/bike2/4.jpg'],
    },
  ]

  return (
    <div className="p-10 'bg-gradient-to-r from-black via-gray-900 to-black min-h-screen">
      <div className="grid md:grid-cols-3 gap-6">
        {bikes.map((bike, i) => (
          <BikeCard key={i} bike={bike} />
        ))}
      </div>
    </div>
  )
}