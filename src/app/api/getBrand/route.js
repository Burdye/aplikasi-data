import  db  from "@/lib/db"
export async function GET () {
    const brand = await db.brand.findMany()
    return new Response(JSON.stringify(brand))
}