import { Router } from 'express'
import employeePoolController from '../controllers/employeePool.controller'

const employeeRouter = Router()

employeeRouter.get('/', employeePoolController.getAllEmployees)
employeeRouter.get('/:id', employeePoolController.getEmployeeById)
employeeRouter.post('/', employeePoolController.addEmployee)
employeeRouter.put('/:id', employeePoolController.updateEmployeeById)
employeeRouter.delete('/:id', employeePoolController.deleteEmployeeById)

export default employeeRouter