const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    location:String,

    cuisine:String,

    rating:Number,

    totalTables:Number,

    openingTime:String,

    closingTime:String,


    admin:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }


},{
    timestamps:true
});

module.exports = mongoose.model("Restaurant", restaurantSchema);