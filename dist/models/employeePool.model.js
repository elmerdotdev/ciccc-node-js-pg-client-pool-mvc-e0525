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
const dbPool_1 = __importDefault(require("../database/dbPool"));
// Fetch all employees
const fetchAll = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield dbPool_1.default.query("SELECT * FROM users");
        return result.rows;
    }
    catch (err) {
        console.error(err);
        return false;
    }
});
// Fetch employee by id
const fetchById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield dbPool_1.default.query(`SELECT * FROM users WHERE id = ${id}`);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
});
// Create employee
const create = (newEmployee) => __awaiter(void 0, void 0, void 0, function* () {
    const { firstname, lastname } = newEmployee;
    try {
        const result = yield dbPool_1.default.query(`INSERT INTO users (firstname, lastname) VALUES ($1, $2) RETURNING *`, [firstname, lastname]);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
});
// Edit employee by id
const editById = (id, updateData) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const foundEmployee = yield fetchById(id); // re-use existing fn
    if (!foundEmployee) {
        return false;
    }
    try {
        const newUpdate = {
            firstname: (_a = updateData.firstname) !== null && _a !== void 0 ? _a : foundEmployee.firstname,
            lastname: (_b = updateData.lastname) !== null && _b !== void 0 ? _b : foundEmployee.lastname
        };
        const result = yield dbPool_1.default.query(`UPDATE users SET firstname = $1, lastname = $2 WHERE id = $3 RETURNING *`, [newUpdate.firstname, newUpdate.lastname, id]);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        return false;
    }
});
// Delete employee by id
const deleteById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield dbPool_1.default.query(`DELETE FROM users WHERE id = ${id}`);
        return true;
    }
    catch (err) {
        console.error(err);
        return false;
    }
});
exports.default = {
    fetchAll,
    fetchById,
    create,
    editById,
    deleteById
};
