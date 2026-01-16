import { Hono } from 'hono'
import * as z from 'zod'
import { zValidator } from '@hono/zod-validator'

const createUserSchema = z.object({
    name: z.string("กรุณากรอกชื่อ")
    .min(2,"ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร"),
    email: z.email("รูปแบบอีเมลไม่ถูกต้อง"),
    phone: z.string()
    .min(10,"เบอร์โทรศัพท์ต้องมีความยาวอย่างน้อย 10 ตัวอักษร")
    .max(15,"เบอร์โทรศัพท์ต้องมีความยาวไม่เกิน 15 ตัวอักษร")
    .optional(),
})


const userRoutes = new Hono()
    
userRoutes.get('/',(c) => {
    return c.json({ massage: 'list of users'})
})


userRoutes.get('/:id', (c) => {
    const { id } = c.req.param()
    return c.json ({ massage: `User details for ID : ${id}`})
})


userRoutes.post('/',
    zValidator('json', createUserSchema)
    ,async (c) => {
    const body = await c.req.json ()
    return c.json({ massage: 'user create' , data: body })
})

export default userRoutes