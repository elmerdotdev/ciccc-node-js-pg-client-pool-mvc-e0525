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
Object.defineProperty(exports, "__esModule", { value: true });
const dbClient_1 = require("../database/dbClient");
// Fetch all employees
const fetchAll = () => __awaiter(void 0, void 0, void 0, function* () {
    const client = (0, dbClient_1.createClient)();
    try {
        yield client.connect(); // Open the connection
        const result = yield client.query("SELECT * FROM users");
        return result.rows;
    }
    catch (err) {
        console.error(err);
        return false;
    }
    finally {
        yield client.end(); // Close the connection
    }
});
// Fetch employee by id
const fetchById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const client = (0, dbClient_1.createClient)();
    try {
        yield client.connect(); // Open the connection
        const result = yield client.query(`SELECT * FROM users WHERE id = ${id}`);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
    finally {
        yield client.end(); // Close the connection
    }
});
// Create employee
const create = (newEmployee) => __awaiter(void 0, void 0, void 0, function* () {
    const { firstname, lastname } = newEmployee;
    const client = (0, dbClient_1.createClient)();
    try {
        yield client.connect(); // Open the connection
        const result = yield client.query(`INSERT INTO users (firstname, lastname) VALUES ($1, $2) RETURNING *`, [firstname, lastname]);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
    finally {
        yield client.end(); // Close the connection
    }
});
// Edit employee by id
const editById = (id, updateData) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const foundEmployee = yield fetchById(id); // re-use existing fn
    if (!foundEmployee) {
        return false;
    }
    const client = (0, dbClient_1.createClient)();
    try {
        yield client.connect(); // Open the connection
        const newUpdate = {
            firstname: (_a = updateData.firstname) !== null && _a !== void 0 ? _a : foundEmployee.firstname,
            lastname: (_b = updateData.lastname) !== null && _b !== void 0 ? _b : foundEmployee.lastname
        };
        const result = yield client.query(`UPDATE users SET firstname = $1, lastname = $2 WHERE id = $3 RETURNING *`, [newUpdate.firstname, newUpdate.lastname, id]);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
    finally {
        yield client.end(); // Close the connection
    }
});
// Delete employee by id
const deleteById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const client = (0, dbClient_1.createClient)();
    try {
        yield client.connect(); // Open the connection
        yield client.query(`DELETE FROM users WHERE id = ${id}`);
        return true;
    }
    catch (err) {
        console.error(err);
        return false;
    }
    finally {
        yield client.end(); // Close the connection
    }
});
exports.default = {
    fetchAll,
    fetchById,
    create,
    editById,
    deleteById
};
