const {Schema,model,Types} = require('mongoose');

const URL_PATTERN = /^https?:\/\/.+$/i;

const electronicsSchema = new Schema({
    name:{type:String,required:true,minlength: [10, 'Name must be at least 10 characters long'] },
    type:{type:String,required:true,minlength: [2, 'Type must be at least 2 characters long']},
    damages:{type:String,required:true,minlength: [10, 'Damages must be at least 10 characters long']},
    image:{type:String, required:true,validate:{
        validator:(value) => URL_PATTERN.test(value),
        message:'Image url is not valid',
    }},
    description:{
        type:String,
        required:true,
        minlength:[10, 'Description must be at least 10 characters long'],
        maxLength:[200,'Description must be no longer than 200 characters']},
        production:{
            type:Number,
            required:true,
            min:[1900,'It must be produced between 1900 and 2023'],
            max:[2023,'It must be produced between 1900 and 2023'],},
        exploitation:{type:Number,min:0},
        price:{type:Number, min:0},
    owner:{type:Types.ObjectId,ref:'User',required:true},
});



const Electronics = model('Electronics', electronicsSchema);

module.exports = Electronics;