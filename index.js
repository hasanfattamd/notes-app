const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
    res.send("ok");
});

const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server is running on the PORT ${PORT}`);
});
