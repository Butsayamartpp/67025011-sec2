import { Hono } from 'hono'

const roleRoutes = new Hono()

roleRoutes.get('/',(c) => {
    return c.json({ massage: 'list of roles'})
})


export default roleRoutes