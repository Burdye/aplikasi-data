import db from "@/lib/db";

export async function GET() {
    const product = await db.product.findMany({
        orderBy: {
            id: 'desc'
        }
    })
    return new Response(JSON.stringify(product))
}