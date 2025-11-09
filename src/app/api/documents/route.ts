import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
   try {

      const access_token = request.cookies.get('access_token')?.value

      console.log(access_token)
      if (!access_token) {
         return NextResponse.json({ error: "Unauthorized yo" }, { status: 401 })
      }

      const GO_UPLOAD_URL = process.env.GO_UPLOAD_URL || 'http://localhost:8080/documents/upload'
      const formData = await request.formData();

      // Rebuild the form data for the Go server
      const goFormData = new FormData();
      for (const [key, value] of formData.entries()) {
         if (value instanceof Blob) {
            goFormData.append(key, value, (value as File).name);
         } else {
            goFormData.append(key, value);
         }
      }
      const goResponse = await fetch(GO_UPLOAD_URL, {
         method: "POST",
         body: goFormData,
         headers: {
            "Authorization": `Bearer ${access_token}`,
         },
      });

      if (!goResponse.ok) {
         const errorData = await goResponse.json();
         return NextResponse.json({ error: errorData.error || 'Upload failed' }, { status: goResponse.status });
      }

      const data = await goResponse.json()
      return NextResponse.json(data, { status: goResponse.status })

   } catch (error) {
      return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
   }
}
