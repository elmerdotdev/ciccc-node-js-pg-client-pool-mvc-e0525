"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const employeePool_controller_1 = __importDefault(require("../controllers/employeePool.controller"));
const employeeRouter = (0, express_1.Router)();
employeeRouter.get('/', employeePool_controller_1.default.getAllEmployees);
employeeRouter.get('/:id', employeePool_controller_1.default.getEmployeeById);
employeeRouter.post('/', employeePool_controller_1.default.addEmployee);
employeeRouter.put('/:id', employeePool_controller_1.default.updateEmployeeById);
employeeRouter.delete('/:id', employeePool_controller_1.default.deleteEmployeeById);
exports.default = employeeRouter;
