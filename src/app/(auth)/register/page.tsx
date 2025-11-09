"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { RegisterForm } from "@/components/register-form"
export default function LoginPage() {
   const formRef = useRef(null)

   useEffect(() => {
      gsap.fromTo(
         formRef.current,
         { opacity: 0, y: 50 },
         { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      )
   }, [])

   return (
      <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
         <div ref={formRef} className="flex w-full max-w-sm flex-col gap-6">

            <RegisterForm />
         </div>
      </div>
   )
}
