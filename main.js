import express from "express";
import { UserRouter} from " ./routes/user.route.js";

const app = express();
const PORT = process.env.PORT

app.use(express.json());


app.listen(PORT,()=>{
    console.log(`Server running on port${PORT}`)
})

