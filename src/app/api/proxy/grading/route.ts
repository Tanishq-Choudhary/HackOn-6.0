import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    const response = await fetch("https://second-life-commerce-backend.onrender.com/api/v1/grading/assess", {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Render API responded with status: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Proxy Grading Error:", error);
    return NextResponse.json({ error: error.message || "Proxy error" }, { status: 500 });
  }
}
