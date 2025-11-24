"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
//  import employeeRouter from './routes/employee.routes' // Client
const employeePool_routes_1 = __importDefault(require("./routes/employeePool.routes")); // Pool
// Create server
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
// Routes
app.use('/employees', employeePool_routes_1.default);
app.get('/', (req, res) => {
    res.status(200).send("Welcome to my server!");
});
// Fallback / 404
app.use((req, res, next) => {
    res.status(404).send("Invalid route!");
});
// Start server
const PORT = process.env.PORT;
if (!PORT) {
    throw new Error("Missing port! Unable to start server");
}
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
// Client connection
// connectDb().then(() => {
//   app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`)
//   })
// }).catch(err => {
//   console.error(err)
//   throw err
// })
