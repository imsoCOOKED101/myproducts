import React from 'react'
import Productcard from './components/Productcard'

import kastskingZephyr1000 from '../public/kastkingZephyr1000.jpg'
import daiwabg1500 from '../public/daiwabg1500.jpg'
import shimanostella from '../public/shimanostella.jpg'
import capungultralightrod from '../public/capungultralightrod.jpg'
import daiwasaltigaLJ from '../public/daiwasaltigaLJ.jpg'
import shimanoultegrabx from '../public/shimanoultegrabx.jpg'


function Products() {
    const Product =[
        {
            imageSource: shimanostella,
            imageAlt: "shimanostella",
            title:"Shimano Stella SW 20000PG",
            price: "₱55,000.00",
            description: "The Shimano Stella SW 20000PG (20 model) is a premium deep jigging spinning reel built for extreme saltwater fishing. With 28 kg max drag."
        },

        {
            imageSource: shimanoultegrabx,
            imageAlt: "shimanoultegra",
            title:"Shimano Ultegra Rod",
            price: "₱13,800.00",
            description:"The Shimano Ultegra Rod is a high-performance surfcasting rod built with advanced carbon technology (Hi-Power X, Spiral X) for long-distance casting."
        },

        {
            imageSource: daiwabg1500,
            imageAlt: "daiwabg1500",
            title: "Daiwa BG1500 Saltwater Spinning Reel",
            price: "₱1,913.00",
            description: "The Daiwa BG1500 is a compact, ultra-light spinning reel with a strong aluminum body, smooth ATD drag, and Digigear system."
        },

        {
            imageSource: daiwasaltigaLJ,
            imageAlt: "daiwasaltigaLJ",
            title: "Daiwa Saltiga LJ",
            price: "₱28,000",
            description: "Premium light jigging rod with MegaTop sensitivity and X45 strength, built for finesse and power in saltwater."
        },

        {
            imageSource: capungultralightrod,
            imageAlt: "capungultralightrod",
            title: "Capung Ultralight rod",
            price: "₱4,000.00",
            description: "The Capung Ultralight Rod is a lightweight carbon spinning roddesigned for finesse fishing, offering sensitivity, durability, and smooth casting "
        },

        {
            imageSource: kastskingZephyr1000,
            imageAlt: "kastkingZephyr1000",
            title: "KastKing Zephyr 1000",
            price: "₱2,900",
            description:"Ultra-light finesse spinning reel (Carbon fiber, 7+1 bearings, 10 lb drag)"
        }
    ]
  return (
    <div>
        <h1 className='bg-gray-800 text-white text-5xl font-bold px-4 py-3 rounded-md w-full text-center'>Products</h1>
        <div className='grid grid-cols-3 gap-10 p-10'>
            {Product.map((item, index) =>(
                <Productcard key ={index} product={item}/>
            ))}
        </div>
    </div>
  )
}

export default Products