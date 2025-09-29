import express from "express"
import { nanoid } from "nanoid"

const app = express()
app.use(express.json())

const urlMap = {}

app.post("/shorten", (req, res) => {
  const { originalUrl } = req.body
  const shortId = nanoid(6)
  urlMap[shortId] = originalUrl
  res.json({ shortUrl: `https://your-app.onrender.com/${shortId}` })
})

app.get("/:shortId", (req, res) => {
  const originalUrl = urlMap[req.params.shortId]
  if (!originalUrl) return res.status(404).send("Not found")
  res.redirect(originalUrl)
})

app.listen(process.env.PORT || 3000, () => 
  console.log("Server running...")
)
