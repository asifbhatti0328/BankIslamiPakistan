import express from 'express'
import {investUser,findInvestUser} from '../controllers/investController.js'
import authUser from '../middlewares/auth.js'


const findInvestRouter= express.Router();
const investRouter= express.Router();



findInvestRouter.post('/user/invest-records',authUser,findInvestUser);
investRouter.post('/user/invest',authUser,investUser);


export  {findInvestRouter,investRouter};

