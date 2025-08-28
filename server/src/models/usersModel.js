import bcrypt from 'bcryptjs';
import pool from '../../db/config.js';


export const createUser = async ( email, password, rol, lenguage) => {
    const hashedPassword = bcrypt.hashSync(password, 5);
    const sqlQuery = {
        text: 'INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4) RETURNING email, rol, lenguage',
        values: [email, hashedPassword, rol, lenguage]
    }
    const response = await pool.query(sqlQuery);
    return response.rows[0];
}

export const findUserByEmail = async (email) =>{
    const sqlQuery = {
        text: 'SELECT * FROM usuarios WHERE email = $1',
        values: [email]
    }

    const {rows} = await pool.query(sqlQuery);

    return rows[0];

}