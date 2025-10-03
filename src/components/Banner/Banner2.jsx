import { motion } from 'motion/react'
import { SlideRigth } from '../../utility/animation'
function Banner2() {
    return (
        <div className='container mx-auto my-14'>
            <div className='bg-[#f9f9f9] py-14 md:py-24 flex justify-center items-center'>
                <div className='flex flex-col justify-center text-center space-y-8 lg:px-44'>
                    <motion.h1 variants={SlideRigth(0.6)} initial="hidden" animate="visible" className='text-3xl lg:text-5xl font-bold uppercase'>Get 20% Discount On Your First Order, Are You Ready To Buy</motion.h1>
                    <motion.p variants={SlideRigth(0.9)} initial="hidden" animate="visible">We will make sure you get the right and the best quality products for your workout</motion.p>
                    <motion.div variants={SlideRigth(1.2)} initial="hidden" animate="visible" className='flex justify-center gap-6'>
                        <button className='primary-btn'>Learn More</button>
                        <button className='border-2 border-primary text-primary font-bold px-5 rounded-lg'>Stay In Touch</button>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Banner2