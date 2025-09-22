const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://admin:GNiLqfbTv2t7E8PL@prasun.ep9snxd.mongodb.net/?retryWrites=true&w=majority');

const User = mongoose.model('User24', {
    name: String,
    email: String,
    password: String
});

const user = new User({
    name: "Prasun",
    email: "prasun@gmail.com",
    password: "123456"
});

user.save().then(() => {
    console.log("User saved successfully");
}).catch((err) => {
    console.log(err);
});
