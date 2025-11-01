import db from "@/lib/db";

export async function POST(req){
    const body = await req.json()
    const data = await db.product.findUnique({
        where: {
            id: body.id,
        }
    })
    return new Response(JSON.stringify(data))
}

// src/app/api/getProductEdit