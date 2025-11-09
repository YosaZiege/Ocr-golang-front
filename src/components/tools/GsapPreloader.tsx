"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap";

const GsapPreloader = () => {
   const loaderRef = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.fromTo(
            '.dot',
            { y: 0, opacity: 0.5 },
            {
               y: -10,
               opacity: 1,
               repeat: -1,
               yoyo: true,
               stagger: 0.15,
               duration: 0.5,
               ease: 'power1.inOut',
            }
         )
      }, loaderRef)
      return () => ctx.revert()
   }, [])

   return (

      <div ref={loaderRef} className="flex justify-center items-center gap-2 h-16">
         <div className="dot w-3 h-3 bg-indigo-500 rounded-full" />
         <div className="dot w-3 h-3 bg-indigo-500 rounded-full" />
         <div className="dot w-3 h-3 bg-indigo-500 rounded-full" />
      </div>
   )
}

export default GsapPreloader
