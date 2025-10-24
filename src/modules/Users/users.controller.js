import { Router } from "express";
import * as service from './service/users.service.js'
import authenticationMiddleware from "../../middlewares/authentication.middleware.js";

const userController=Router();

userController.post('/signup',service.signupService)
userController.post('/login',service.loginService)
userController.post('/update',authenticationMiddleware,service.updateService)
userController.delete('/delete',authenticationMiddleware,service.DeleteService)
userController.get('/getUser',authenticationMiddleware,service.getUser)


export default userController;