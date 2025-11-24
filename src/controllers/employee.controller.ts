import { Request, Response } from 'express'
import employeeModel from '../models/employee.model'
import { Employee } from '../types/employee'

/**
 * Get all employees GET /employees
 * @param {Request} req 
 * @param {Response} res 
 * @returns List of employees
 */
const getAllEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await employeeModel.fetchAll()
    if (!employees) {
      res.status(500).json({ message: "Error fetching employees" })
      return
    }
    res.status(200).json(employees)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

/**
 * Get employee by id GET /employees/:id
 * @param {Request} req 
 * @param {Response} res 
 * @returns Return employee by id if found
 */
const getEmployeeById = async (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id)
  try {
    const employee = await employeeModel.fetchById(id)
    if (!employee) {
      res.status(404).json({ message: "Employee not found!" })
      return
    }
    res.status(200).json(employee)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

/**
 * Add employee POST /employees
 * @param {Request} req 
 * @param {Response} res 
 * @returns Returns created employee object
 */
const addEmployee = async (req: Request<{}, Omit<Employee, 'id'>>, res: Response) => {
  const { firstname, lastname } = req.body
  if (!firstname.trim() || !lastname.trim()) {
    res.status(400).json({ message: "First or last name is empty!" })
    return
  }
  try {
    const newEmployee = await employeeModel.create({
      firstname,
      lastname
    })
    if (!newEmployee) {
      res.status(500).json({ message: "Something went wrong! Unable to add employee" })
      return
    }
    res.status(201).json(newEmployee)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

/**
 * Update employee by id PUT /employees/:id
 * @param {Request} req 
 * @param {Response} res 
 * @returns Updated employee object
 */
const updateEmployeeById = async (req: Request<{ id: string }, Partial<Employee>>, res: Response) => {
  const id = Number(req.params.id)
  const { firstname, lastname } = req.body
  try {
    const updatedEmployee = await employeeModel.editById(id, {
      firstname,
      lastname
    })
    if (!updatedEmployee) {
      res.status(404).json({ message: "Employee not found!" })
      return
    }
    res.status(200).json(updatedEmployee)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

/**
 * Delete employee by id DELETE /employees/:id
 * @param {Request} req 
 * @param {Response} res 
 * @returns Success deletion message
 */
const deleteEmployeeById = async (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id)
  try {
    const result = await employeeModel.deleteById(id)
    if (!result) {
      res.status(500).json({ message: "Failed to delete employee" })
      return
    }
    res.status(200).json({ message: "Employee deleted!" })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}

export default {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployeeById,
  deleteEmployeeById
}