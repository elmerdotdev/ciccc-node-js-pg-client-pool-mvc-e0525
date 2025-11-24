import express, { Request, Response, NextFunction } from 'express'
import dotenv from 'dotenv'
dotenv.config()
import { connectDb } from './database/dbClient'
//  import employeeRouter from './routes/employee.routes' // Client
import employeeRouter from './routes/employeePool.routes' // Pool

// Create server
const app = express()

// Middleware
app.use(express.json())

// Routes
app.use('/employees', employeeRouter)
app.get('/', (req: Request, res: Response) => {
  res.status(200).send("Welcome to my server!")
})

// Fallback / 404
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).send("Invalid route!")
})

// Start server
const PORT = process.env.PORT
if (!PORT) {
  throw new Error("Missing port! Unable to start server")
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

// Client connection
// connectDb().then(() => {
//   app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`)
//   })
// }).catch(err => {
//   console.error(err)
//   throw err
// })
