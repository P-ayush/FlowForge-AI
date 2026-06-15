import jwt from 'jsonwebtoken'
export interface JwtPayload {
    id: string;
    email: string;
}

export const generateToken = ({ id, email }: JwtPayload) => {
    return jwt.sign({ id, email }, process.env.JWT_SECRET as string)
}
export const verifyToken = (token: string): JwtPayload => {
    return jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload
}