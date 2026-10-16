import mongoose, { Schema } from "mongoose";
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
    }
});
// create model, inheriting from mongoose and make public
const Appliance = mongoose.model('Appliance', applianceSchema);
export default Appliance;
