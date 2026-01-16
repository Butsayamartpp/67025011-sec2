import * as z from 'zod' 
import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'

const createdProduct = z.object({
    ProductID: z.coerce.number().int() 
        .refine(val => val >= 10000 && val <= 99999, { 
            message: "รหัสสินค้าต้องเป็นตัวเลขที่มีความยาว 5 หลัก",
        }),
    
    ProductName: z.string("กรุณากรอกชื่อ")
        .min(5, "ชื่อสินค้าต้องมีความยาวอย่างน้อย 5 ตัวอักษร"),
    price: z.coerce.number().min(0, "ราคาขายต้องมากกว่าหรือเท่ากับ 0"),
    Cost: z.coerce.number().min(0, "ต้นทุนต้องมากกว่าหรือเท่ากับ 0"),
    note: z.string().optional()
})

const productRoutes = new Hono()

productRoutes.post('/',
    zValidator('json', createdProduct)
    , async (c) => {
    const body = await c.req.json()
    return c.json({ message: 'Products created', data: body})
    }
)

export default productRoutes
