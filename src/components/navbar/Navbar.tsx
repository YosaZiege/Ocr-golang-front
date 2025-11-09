"use client"
import Link from "next/link"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"

const Navbar = () => {
   const [isLoggedIn, setIsLoggedIn] = useState(false)
   useEffect(() => {
      const token = document.cookie
         .split("; ")
         .find(row => row.startsWith("access_token="))
      setIsLoggedIn(!!token)
   }, [])
   return (
      <header className="w-full bg-white shadow-sm sticky top-0 z-50 " id="header">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
               <div className="flex items-center">
                  <div className="flex-shrink-0">
                     <h1 className="text-xl font-bold text-indigo-600">
                        <i className="fa-solid fa-file-pdf mr-2"></i>
                        PDFExtract
                     </h1>
                  </div>
               </div>
               <nav className="hidden md:flex space-x-8">
                  <a
                     href="#"
                     className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                  >
                     Home
                  </a>
                  <a
                     href="#features"
                     className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                  >
                     Features
                  </a>
                  <a
                     href="#how-it-works"
                     className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
                  >
                     How It Works
                  </a>

               </nav>
               <div className="hidden md:flex items-center space-x-4">
                  {!isLoggedIn && (


                     <Button
                        variant="outline"
                        className="!rounded-button whitespace-nowrap cursor-pointer"

                     >
                        <Link href="/login">
                           Sign In
                        </Link>
                     </Button>
                  )}
                  <Button className="bg-indigo-600 hover:bg-indigo-700 !rounded-button whitespace-nowrap cursor-pointer">
                     Get Started
                  </Button>

               </div>
               <div className="md:hidden flex  items-center">
                  <button className="text-gray-700 hover:text-indigo-600 cursor-pointer">
                     <i className="fa-solid fa-bars text-xl"></i>
                  </button>
               </div>
            </div>
         </div>
      </header>


   )
}

export default Navbar
