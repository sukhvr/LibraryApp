const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./connectionDB");

dotenv.config();

const app = express();
app.use(express.json());

connectDB();

const bookRouter = require("./routes/bookRoute");
const userRouter =require("./routes/userRoute");
const borrowRouter = require("./routes/borroRoute");
app.use("/api/books", bookRouter);
app.use("/api/users",userRouter);
app.use("/api/borrow",borrowRouter);

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
