import db from "@/lib/db";

export async function POST(req){
    const body = await req.json()
    const product = await db.product.update({
        where: {
            id: body.id,
        },
        data: {
            name: body.name,
            price: body.price,
            brand: body.brand
        }
    })
    return new Response(JSON.stringify(product))
}