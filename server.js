const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

app.get("/api/message", (req, res) => {
    res.json({
        lines: [
            "Hey...",
            "Roses are red 
             Violet are blue 
             I don't know why 
             But 
             {just fuck you}"
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
