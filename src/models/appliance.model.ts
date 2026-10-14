import mongoose, { Schema } from "mongoose";
import {convertProcessSignalToExitCode} from "node:util";

interface IAppliance {
    ID: Number;
    name: string;
    brand: string;
    intensity: string;
    date: Date;
}

// define model including validation
const applianceSchema = new Schema({
    applianceID: {
        type: Number,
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
    date: {
        type: Date,
        default: Date.now
    }
});

// create model, inheriting from mongoose and make public
const Appliance = mongoose.model<IAppliance>('Appliance', applianceSchema);
export default Appliance;