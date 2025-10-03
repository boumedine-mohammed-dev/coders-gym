import { useState } from 'react'
import { ProductsData } from '../../mockData/data';
import { motion } from "motion/react"
function TabComp() {
    const [activeTab, setActiveTab] = useState("All");
    const tabs = ["All", "Yoga", "Fitness", "Muscles"]
    const filteredCards = activeTab === "All" ? ProductsData : ProductsData.filter((card) => card.category === activeTab)
    return (
        <div className='container mx-auto my-12 md:my-16'>
            <div className='flex space-x-4 mb-4 p-6 justify-center'>
                {tabs.map((b) => {
                    return (
                        <button key={b} onClick={() => setActiveTab(b)} className={`py-2 px-4 rounded ${activeTab === b ? "bg-primary text-white" : "bg-gray-200 text-gray-700"}`}>
                            {b}
                        </button>
                    )
                })}
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredCards.map((card, index) => {
                    return (
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            id={card.id} key={index} className='p-4 border rounded shadow-sm space-y-2'>
                            <img src={card.image} alt='img' className='h-[240px] w-full object-cover' />
                            <p className='text-xl font-semibold'> {card.title} </p>
                            <p className='text-gray-500'> {card.category} </p>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

export default TabComp