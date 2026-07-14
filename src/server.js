import "dotenv/config"
import {ApolloServer} from "@apollo/server";
import{startStandaloneServer} from "@apollo/server/standalone"
import{typeDefs} from "../src/graphql/typeDefs.js"
import { resolvers } from "./graphql/resolvers.js";
import { pool } from "./config/db.js";
 
await pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`);

const server = new ApolloServer({
    typeDefs,
    resolvers
})


export const  startServer = async()=>{
    const {url} =  await startStandaloneServer(server,{
    listen:{
        port:process.env.PORT
    }
})
console.log(`Server is running at ${url}`)
}
