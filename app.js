import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hola Mundo CI/CD 🚀");
});

export default app;
