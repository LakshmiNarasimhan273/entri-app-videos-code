const mongoose = require("mongoose");

const dbConnection = async () => {
    try{
        await mongoose.connect(process.env.atlasport, {
            ssl: true,
            tlsAllowInvalidCertificates: false
        });
        console.log("Database Connected");
    }catch(err){
        console.log(err.message);
    }
}

module.exports = dbConnection;