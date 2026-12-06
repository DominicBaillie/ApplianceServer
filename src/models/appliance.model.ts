import mongoose, { Schema } from "mongoose";
import {convertProcessSignalToExitCode} from "node:util";

interface IAppliance {
    applianceID: Number;
    name: string;
    brand: string;
    desc: string;
    date: Date;
    details: APDetails[];
}
interface APDetails{
    weight: number;
    height: number;
    width: number;
    cost: number;
    condition: string;
}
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
const Appliance = mongoose.model<IAppliance>('Appliance', applianceSchema);
export default Appliance;