const express = require("express");
const app = express();
const port = 6161;
const db = require("./Database/Conn");
const user = require("./Routes/user");

const cors = require("cors");
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth/", user);

app.listen(port, () => {
  console.log(`Server is started ${port}`);
});
