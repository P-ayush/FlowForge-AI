import { Request, Response } from "express";
import { hashPassword, verifyPassword } from "../utils/password";
import { generateToken } from "../utils/jwt";
import { User } from "../models";

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const existingUser = await User.findOne({ where: { email } })
        if (!existingUser) {
            return res.status(401).json({
                status: false,
                message: "Invalid Credentials",
            })
        }
        const verify = await verifyPassword(password, existingUser.passwordHash)
        if (!verify) {
            return res.status(401).json({
                status: false,
                message: "Invalid Credentials",
            })
        }
        const token = generateToken({ id: existingUser.id, email: existingUser.email })
        delete existingUser.dataValues.passwordHash

        return res.status(200).json({
            status: true,
            message: "Login successful",
            data: existingUser,
            token
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}

export const signUp = async (req: Request, res: Response) => {
    try {
        const { email, password, name } = req.body
        const existingUser = await User.findOne({ where: { email: email } })
        if (existingUser) {
            return res.status(400).json({
                status: false,
                message: "User already exists",
            })
        }
        const hashedPassword = await hashPassword(password)
        const user = await User.create({ email, name, passwordHash: hashedPassword })
        const token = generateToken({ id: user.id, email: user.email })
        delete user.dataValues.passwordHash
        return res.status(201).json({
            status: true,
            message: "Sign-up successful",
            data: user,
            token
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            status: false,
            message: "Something went wrong",
        })
    }
}