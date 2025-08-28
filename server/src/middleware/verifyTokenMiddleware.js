import jwt from "jsonwebtoken";
import 'dotenv/config';

export const verifyToken = (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token){
            return res.status(403).json({message: "No se proporcionó un token de autorización"});
        }

        const extractToken = token.split(' ')[1];
        const decoded = jwt.verify(extractToken, process.env.JWT_SECRET);
        req.user = decoded.email;
        next();
    } catch (error) {
        return res.status(401).json({message:'Token no válido'});
    }
}

export const verifyCredentials = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {

    return res.status(400).send({ message: 'Email y contraseña son obligatorios.' });
  }
  next();
};

export const reporteConsulta = async (req, res, next) => {
  try {
    const query = req.query;
    const url = req.url
    
    console.log(
      `${new Date()} - ${url} - ${JSON.stringify(query)}`,   
    )
    next()
  } catch (error) {
    console.log(error)
  }
}