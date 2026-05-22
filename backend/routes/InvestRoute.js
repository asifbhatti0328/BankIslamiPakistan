import express from 'express'
import {investUser,findInvestUser,completedInvestUser} from '../controllers/investController.js'
import authUser from '../middlewares/auth.js'


const findInvestRouter= express.Router();
const investRouter= express.Router();
const completedInvestRouter= express.Router();




findInvestRouter.post('/user/invest-records',authUser,findInvestUser);
investRouter.post('/user/invest',authUser,investUser);
completedInvestRouter.post('/user/invest-completed',authUser,completedInvestUser);


export  {findInvestRouter,investRouter,completedInvestRouter};