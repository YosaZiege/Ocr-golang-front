import { NextResponse } from 'next/server'

export async function POST(request: Request) {
   try {
      const body = await request.json()
      const goBackendRes = await fetch(`http://localhost:8080/users`, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
         },
         body: JSON.stringify(body),
      })

      const text = await goBackendRes.text()
      let data

      try {
         data = JSON.parse(text)
      } catch {
         data = text
      }

      if (!goBackendRes.ok) {
         return NextResponse.json(
            { error: data?.error || 'Register failed endpoint' },
            { status: goBackendRes.status }
         )
      }



      const response = NextResponse.json(data, { status: 200 })
      response.cookies.set({
         name: 'access_token',
         value: data.access_token,
         httpOnly: false,
         sameSite: 'lax',
         secure: process.env.NODE_ENV === 'production',
         maxAge: 60 * 60,
         path: '/',
      })
      return response
   } catch (error) {
      console.error('Error calling Go backend:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
   }
}

