const express = require('express');
const User = require('../Models/user');
const bcrypt = require('bcrypt');
const {v4:uuidv4}=require('uuid');
const {setMap,getMap}=require('../Services/auth')




const register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields required"
            });

        }

        const duplicate = await User.findOne({ email });
        if (duplicate) {
            return res.status(409).json({
                message: "Email already exists"
            })
        }
        const hash = await bcrypt.hash(password, 10);
        const userDB = await User.create({
            name: username,
            password: hash,
            email: email,
            role: role,
        });
        if (userDB) {
            return res.status(201).json({
                message: "Registration Successful",
                user: {
                    name: username,
                    email: email
                }
            }

            )
        }
    }
    catch (error) {
        console.log("Error occured", error);
        return res.status(500).json({
            message: "Internal server error"
        })
    }

}


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Something went wrong"
            })
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "Email not found" })
        }

        const match = await bcrypt.compare(password, user.password);


        if (!match) {
            return res.status(400).json({
                message: "Either one is wrong",

            })
        }
        
        const sessionId=uuidv4();
        setMap(sessionId,user);
        res.cookie("uId",sessionId);

        

        return res.status(200).json({
            message: "Login Successfull",
            user:{name: user.name,
            email: user.email}

        })

    }
    catch (error) {
        return res.status(500).json({
            message: "Error occured"
        })
    }


}

module.exports = { register, login };
