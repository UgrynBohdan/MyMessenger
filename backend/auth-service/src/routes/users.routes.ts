import { Router } from 'express'

import authMiddleware from '../middlewares/auth';
import * as controllers from '../controllers/users.controller';

const router = Router()


router.get('/users', controllers.selectAllUsers)

router.post('/users/signin', controllers.signInUser)

router.post('/users/login', controllers.logInUser)

router.delete('/users', authMiddleware, controllers.deleteUser)


router.get('/pod', (req: Request, res: any) => {
    res.status(418).send('Я не кавоварка!')
})

export default router