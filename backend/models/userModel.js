import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    fullName: { type: String, required: [true, 'Please add fullName']},
    email: { type: String,  required: [true, 'Please add email'], unique: true, trim: true },
    phone: { type: String, unique: true, required: [true, 'Please add phone'] },
    password: { type: String, min: 8, max: 15, required: [true, 'Please add password'] },
    availableBalance: { type: Number, default: 5000 },
    totalDeposit: { type: Number, default: 0 },
    totalInvest: { type: Number, default: 0 },
    totalWithdraw: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
},{timestamps: true});

const userModel = mongoose.models.user || mongoose.model('user', userSchema);
export default userModel;
