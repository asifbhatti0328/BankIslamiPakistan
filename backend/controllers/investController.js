import investModel from '../models/investModel.js'
import userModel from '../models/userModel.js'
import mongoose from 'mongoose';


//Route for user investment
const investUser = async (req, res) => {
    try {
        const { userId, title, returnRate, totalProfitAmount, investmentAmount, investPlusProfit, duraction } = req.body;

        const newInvestment = new investModel({
            userId,
            title,
            returnRate,
            totalProfitAmount,
            investmentAmount,
            investPlusProfit,
            duraction,
            startingDate: new Date(Date.now()),
            endingDate: new Date(Date.now() + duraction * 24 * 60 * 60 * 1000),
        })

        const investment = await newInvestment.save();
        res.json({ success: true, investment })


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })

    }
}


//Route for user find investment
const findInvestUser = async (req, res) => {
    try {
        const { userId,  stateValue} = req.body;
        const investmentsData = await investModel.find({ userId, status: stateValue });
        res.json({ success: true, investmentsData });


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })

    }
}





export { investUser, findInvestUser };