import { createUser, findUserByEmail } from "../models/usersModel.js";

export const registerUser = async (req, res) =>{
    try {
        const {email, password, rol, lenguage} = req.body;
        const existingUser = await findUserByEmail(email);
        if(existingUser){
            return res.status(400).json({message: "El usuario ya existe"});
        }
        const user = await createUser(email, password, rol, lenguage);
        res.status(201).json({message:'Usuario creado correctamente', user});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

export const getUserByEmail = async (req, res) => {
    try {
        const userArr=[]
        const user = await findUserByEmail(req.user);

        if(!user){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        userArr.push(user)


        res.send(userArr)
    } catch (error) {
        res.status(500).json({message: "Error al obtener al usuario"});
        
    }
}