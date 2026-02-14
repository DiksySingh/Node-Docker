require("dotenv").config();
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    console.log("Server working fine.");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening at port: ${PORT}`);
});
