import express from "express"
import notesRoutes from "./routes/notes.routes.js"

// create app
const PORT = 3000
const app = express();

// middleware
app.use(express.json())

// register routes
app.use("/notes", notesRoutes)

app.get("/", (req, res) => {
  console.log(`Notes API is running!!!`)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})