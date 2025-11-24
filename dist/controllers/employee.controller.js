"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_model_1 = __importDefault(require("../models/employee.model"));
/**
 * Get all employees GET /employees
 * @param {Request} req
 * @param {Response} res
 * @returns List of employees
 */
const getAllEmployees = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const employees = yield employee_model_1.default.fetchAll();
        if (!employees) {
            res.status(500).json({ message: "Error fetching employees" });
            return;
        }
        res.status(200).json(employees);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
/**
 * Get employee by id GET /employees/:id
 * @param {Request} req
 * @param {Response} res
 * @returns Return employee by id if found
 */
const getEmployeeById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    try {
        const employee = yield employee_model_1.default.fetchById(id);
        if (!employee) {
            res.status(404).json({ message: "Employee not found!" });
            return;
        }
        res.status(200).json(employee);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
/**
 * Add employee POST /employees
 * @param {Request} req
 * @param {Response} res
 * @returns Returns created employee object
 */
const addEmployee = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { firstname, lastname } = req.body;
    if (!firstname.trim() || !lastname.trim()) {
        res.status(400).json({ message: "First or last name is empty!" });
        return;
    }
    try {
        const newEmployee = yield employee_model_1.default.create({
            firstname,
            lastname
        });
        if (!newEmployee) {
            res.status(500).json({ message: "Something went wrong! Unable to add employee" });
            return;
        }
        res.status(201).json(newEmployee);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
/**
 * Update employee by id PUT /employees/:id
 * @param {Request} req
 * @param {Response} res
 * @returns Updated employee object
 */
const updateEmployeeById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    const { firstname, lastname } = req.body;
    try {
        const updatedEmployee = yield employee_model_1.default.editById(id, {
            firstname,
            lastname
        });
        if (!updatedEmployee) {
            res.status(404).json({ message: "Employee not found!" });
            return;
        }
        res.status(200).json(updatedEmployee);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
/**
 * Delete employee by id DELETE /employees/:id
 * @param {Request} req
 * @param {Response} res
 * @returns Success deletion message
 */
const deleteEmployeeById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = Number(req.params.id);
    try {
        const result = yield employee_model_1.default.deleteById(id);
        if (!result) {
            res.status(500).json({ message: "Failed to delete employee" });
            return;
        }
        res.status(200).json({ message: "Employee deleted!" });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});
exports.default = {
    getAllEmployees,
    getEmployeeById,
    addEmployee,
    updateEmployeeById,
    deleteEmployeeById
};
