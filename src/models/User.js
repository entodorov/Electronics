const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique:true, minlength: [3, 'Username must be at least 3 characters long']},
    email: {type: String, required: true, minLength: 10,
        unique: {
         value: true,
         message: 'Email already exists.'
    }},
    password: {type: String, required: true, minLength: 4},
});

userSchema.path('email').validate(function (emailInput) {
    const emailDb = mongoose.model('User').findOne({email: emailInput});
    return !!emailDb;
});


userSchema.virtual('repeatPassword').set(function (value) {
if(value != this.password){
    throw new Error('Password missmatch.')
}
});

userSchema.pre('save', async function () {
const hash = await bcrypt.hash(this.password, 10);
this.password = hash;
})

const User = mongoose.model('User', userSchema);
module.exports = User;