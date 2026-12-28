import React from 'react'

const Categories = () => {
  return (
    <>
    <div>
      <section className="px-6 md:px-12 py-12">

        <h2 className="text-3xl text-center mb-8">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Women */}
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80"
              alt="Women's clothing"
              width="500"
              height="400"
              className="object-contain rounded-2xl"
             />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl mb-2">Women</h3>

              <button className="bg-white text-black px-5 py-2">
                Explore Collection
              </button>
            </div>

          </div>


          {/* Men */}
          <div className="relative">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvyqKRyTpRJe3YDBAFt5odVx-mck5t0scCYJIQDptH7Q&s=10"
              alt="Men's clothing"
              width="500"
              height="400"
              className="object-contain rounded-2xl"
             />

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl mb-2">Men</h3>

              <button className="bg-white text-black px-5 py-2">
                Explore Collection
              </button>
            </div>

          </div>

        </div>

      </section>
    </div>
    </>
  )
}

export default Categories