import investModel from '../models/investModel.js'
import userModel from '../models/userModel.js'
import mongoose from 'mongoose';


//Route for user investment
const investUser = async (req, res) => {
    try {
        const { userId, title, returnRate, totalProfitAmount, investmentAmount, investPlusProfit, duraction } = req.body;
        const user = await userModel.findById(userId);
        user.availableBalance = user.availableBalance - investmentAmount;
        user.totalInvest = user.totalInvest + Number(investmentAmount);
        await user.save();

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
        const { userId, stateValue } = req.body;
        const investData = await investModel.find({ userId, status: stateValue });

        for (let invest of investData) {
            const now = new Date();
            const start = new Date(invest.startingDate);
            const end = new Date(invest.endingDate);

            if (now >= end && invest.status === 'claimed') {
                invest.progress = 100;
                invest.status = 'claimed';
            } else if (now >= end) {
                invest.progress = 100;
                invest.status = 'completed';
            } else if (now > start) {
                const totalDuration = end - start;
                const elapsed = now - start;
                invest.progress = Number(((elapsed / totalDuration) * 100).toFixed(2));
                invest.status = 'running';
            }

            await invest.save();
        }



        const investmentsData = await investModel.find({ userId, status: stateValue });
        res.json({ success: true, investmentsData });


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })

    }
}




//Route for user completed investment
const completedInvestUser = async (req, res) => {
    try {
        const { investmentId,userId,investPlusProfit } = req.body;
               const user = await userModel.findById(userId);
        user.availableBalance = user.availableBalance + investPlusProfit;
        await user.save();
        const investData = await investModel.findById(investmentId);
        investData.status = 'claimed';
        await investData.save();

        res.json({ success: true, message: "Investment claimed successfully." });


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })

    }
}







export { investUser, findInvestUser,completedInvestUser };