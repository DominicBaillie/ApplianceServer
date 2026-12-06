import mongoose, { Schema } from "mongoose";
const detailSchema = new Schema({
    weight: {
        type: Number,
        min: 1
    },
    height: {
        type: Number,
        min: 1
    },
    width: {
        type: Number,
        min: 1
    },
    cost: {
        type: Number,
        min: 1
    },
    condition: {
        type: String,
        enum: ['new', 'used', 'refurbished']
    }
});
// define model including validation
const applianceSchema = new Schema({
    applianceID: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        trim: true,
        required: true
    },
    brand: {
        type: String,
        min: 3
    },
    desc: {
        type: String,
        min: 10
    },
    date: {
        type: Date,
        default: Date.now
    },
    details: [detailSchema]
});
// Create model
const Appliance = mongoose.model('Appliance', applianceSchema);
export default Appliance;
