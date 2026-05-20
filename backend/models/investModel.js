import mongoose from 'mongoose';

const investSchema = new mongoose.Schema({
    userId: {type:String,required:true },
    title: {type:String,required:true},
    returnRate: {type:Number,required:true},
    totalProfitAmount: {type:Number,required:true},
    investmentAmount: {type:Number,required:true},
    investPlusProfit: {type:Number,required:true},
    duraction: {type:Number,required:true},
    progress: {type:Number,default: 0},
    startingDate: {type:Date,required:true},
    endingDate: {type:Date,required:true},
    status: {type:String,enum:['In Progress','Complete','Claimed'],default:'In Progress'},
})

const investModel= mongoose.models.invest || mongoose.model('invest', investSchema);
export default investModel;
