import { createClient } from "../database/dbClient";
import { Employee } from "../types/employee";

// Fetch all employees
const fetchAll = async () => {
  const client = createClient()
  try {
    await client.connect() // Open the connection
    const result = await client.query("SELECT * FROM users")
    return result.rows
  } catch (err) {
    console.error(err)
    return false
  } finally {
    await client.end() // Close the connection
  }
}

// Fetch employee by id
const fetchById = async (id: number) => {
  const client = createClient()
  try {
    await client.connect() // Open the connection
    const result = await client.query(`SELECT * FROM users WHERE id = ${id}`)
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  } finally {
    await client.end() // Close the connection
  }
}

// Create employee
const create = async (newEmployee: Omit<Employee, 'id'>) => {
  const { firstname, lastname} = newEmployee
  const client = createClient()
  try {
    await client.connect() // Open the connection
    const result = await client.query(`INSERT INTO users (firstname, lastname) VALUES ($1, $2) RETURNING *`, [firstname, lastname])
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  } finally {
    await client.end() // Close the connection
  }
}

// Edit employee by id
const editById = async (id: number, updateData: Partial<Employee>) => {
  const foundEmployee = await fetchById(id) // re-use existing fn
  if (!foundEmployee) {
    return false
  }
  const client = createClient()
  try {
    await client.connect() // Open the connection
    const newUpdate = {
      firstname: updateData.firstname ?? foundEmployee.firstname,
      lastname: updateData.lastname ?? foundEmployee.lastname
    }
    const result = await client.query(`UPDATE users SET firstname = $1, lastname = $2 WHERE id = $3 RETURNING *`, [newUpdate.firstname, newUpdate.lastname, id])
    return result.rows[0]
  } catch (err) {
    console.error(err)
    return false
  } finally {
    await client.end() // Close the connection
  }
}

// Delete employee by id
const deleteById = async (id: number) => {
  const client = createClient()
  try {
    await client.connect() // Open the connection
    await client.query(`DELETE FROM users WHERE id = ${id}`)
    return true
  } catch (err) {
    console.error(err)
    return false
  } finally {
    await client.end() // Close the connection
  }
}

export default {
  fetchAll,
  fetchById,
  create,
  editById,
  deleteById
}