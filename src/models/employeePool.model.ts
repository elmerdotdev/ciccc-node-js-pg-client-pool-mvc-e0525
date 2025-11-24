import pool from '../database/dbPool'
import { Employee } from '../types/employee'

// Fetch all employees
const fetchAll = async () => {
  try {
    const result = await pool.query("SELECT * FROM users")
    return result.rows
  } catch (err) {
    console.error(err)
    return false
  }
}

// Fetch employee by id
const fetchById = async (id: number) => {
  try {
    const result = await pool.query(`SELECT * FROM users WHERE id = ${id}`)
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  }
}

// Create employee
const create = async (newEmployee: Omit<Employee, 'id'>) => {
  const { firstname, lastname } = newEmployee
  try {
    const result = await pool.query(`INSERT INTO users (firstname, lastname) VALUES ($1, $2) RETURNING *`, [firstname, lastname])
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  }
}

// Edit employee by id
const editById = async (id: number, updateData: Partial<Employee>) => {
  const foundEmployee = await fetchById(id) // re-use existing fn
  if (!foundEmployee) {
    return false
  }
  try {
    const newUpdate = {
      firstname: updateData.firstname ?? foundEmployee.firstname,
      lastname: updateData.lastname ?? foundEmployee.lastname
    }
    const result = await pool.query(`UPDATE users SET firstname = $1, lastname = $2 WHERE id = $3 RETURNING *`, [newUpdate.firstname, newUpdate.lastname, id])
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  }
}

// Delete employee by id
const deleteById = async (id: number) => {
  try {
    await pool.query(`DELETE FROM users WHERE id = ${id}`)
    return true
  } catch (err) {
    console.error(err)
    return false
  }
}

export default {
  fetchAll,
  fetchById,
  create,
  editById,
  deleteById
}