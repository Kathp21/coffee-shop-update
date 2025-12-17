import { Coffee } from "lucide-react"
import { Link } from "react-router-dom"

export const Footer = () => {
    return(
        <footer className="p-4 md:p-8">

            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 md:gap-12 mb-8">
            {/* Brand section */}
            <div className="">
                <div className="flex items-center gap-2 mb-2 md:mb-3">
                    <Coffee  
                        strokeWidth={2.8}
                        className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8"
                    />
                    <h2 className='text-xl md:text-2xl font-serif font-bold text-text-dark'>Cozy Café</h2>
                </div>
                <p>Crafting moments of tranquility, one cup of a time.</p>
            </div>

            {/* Quick links */}
            <div className="flex flex-col">
                <h2 className='text-xl md:text-2xl font-serif font-bold text-text-dark mb-2 md:mb-3'>Qick Links</h2>
                <Link to='/menu'>Menu</Link>
                <Link to='/about'>About</Link>
                <Link to='/location'>Location</Link>
                <Link to='/contact'>Contact</Link>

            </div>

            {/* Follow us */}
            <div className="flex flex-col">
                <h2 className='text-xl md:text-2xl font-serif font-bold text-text-dark mb-2 md:mb-3'>Follow us</h2>
                <Link to='/'>Instagram</Link>
                <Link to='/'>Facebook</Link>
                <Link to='/'>Twitter</Link>
            </div>
            </div>
            {/* Copyright */}
            <div className="text-center pt-6 border-t border-text-dark/10">
                <p className="text-text-dark/60 text-sm">
                    © {new Date().getFullYear()} Cozy Café. All rights reserved.
                </p>
            </div>
        </footer>
    )
}