const express = require("express");
const app = express();
const customerRoutes = require("./routes/customerRoutes");

// built-in middlewares
app.use(express.json());
app.use("/customer", customerRoutes);

app.listen(3000, () => {
    console.log("Server running on 3000");
})