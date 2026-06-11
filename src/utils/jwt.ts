import jwt from 'jsonwebtoken'

export const generateToken = ({ id, email }: { id: string, email: string },) => {
    return jwt.sign({ id, email }, process.env.JWT_SECRET as string)
}
export const verifyToken = (token: string) => {
    return jwt.verify(token, process.env.JWT_SECRET as string)
}