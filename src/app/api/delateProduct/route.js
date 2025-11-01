import db from "@/lib/db";

export async function POST(req){
    
    const body = await req.json()
    const product = await db.product.delete({
        where: {
            id: body.id,
        }
    })
    return new Response(JSON.stringify(product))
}