 
 import bcrypt from "bcrypt";
import { GraphQLError } from "graphql";
import { pool } from "../config/db.js";


 
 
 
 export const register =  async(email,password)=>{

        const normalizedEmail = email.trim().toLowerCase();
        
        const existingUser = await pool.query(
            `SELECT id FROM users WHERE email= $1`,
            [normalizedEmail]
        )

        if(existingUser.rows.length>0){
            throw new GraphQLError("Email is alredy registered",{
                extensions:{
                    code:"EMAIL_IS_ALREADY_EXIST"
                }
            })
            // throw new Error("Email is alredy registered")
        }

        const hashedPass = await bcrypt.hash(password,10)
        //10 is a saltround



        const result = await pool.query(

            `
            INSERT INTO users(email,password)
            VALUES($1, $2)
            RETURNING id,email,created_at
            `,
            [normalizedEmail,hashedPass]
        )

        const user= result.rows[0];

        return {
            success:true,
            message:"User registered successfully",
            user:{
                id:user.id,
                email:user.email,
                createdAt:user.created_at.toISOString(),
            }
        }

        }


    export const login = async(email,password)=>{
          const normalizedEmail = email.trim().toLowerCase();
        
        const existingUser = await pool.query(
            `SELECT id, email, password, created_at FROM users WHERE email= $1
           `,
            [normalizedEmail]
        )

        if(existingUser.rows.length===0){
            
            throw new GraphQLError("Email is not registered yet",{
                extensions:{
                    code:"EMAIL_IS_NOT_EXIST_IN_RECORD"
                }
            })
            // throw new Error("Email is not registered yet")
        }
        const user = existingUser.rows[0];

        const hashedPass = user.password
        const isMatch = await bcrypt.compare(password,hashedPass)
        if(!isMatch)
        {
            throw new GraphQLError("Password is wrong. Use another one",{
                extensions:{
                    code:"ENTERERD_PASSWORD_IS_WRONG"
                }
            })
            // throw new Error ("Password is wrong. Use another one")
        }
        return {
            success:true,
            message:"Successfully logedIn",
            user:{
                id:user.id,
                email,
                createdAt:user.created_at.toISOString()
            }
        }

        }