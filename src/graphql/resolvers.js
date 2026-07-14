import  {register,login} from "../services/auth.service.js";

export const resolvers = {
    Query:{
        hello:()=>{
            return "Hello from Apollo Server!"
        }
    },

    Mutation :{
        register:(_,{email,password})=>{
            return register(email,password)
        },
        login:(_,{email,password})=>{
            return login(email,password)
        }
    }
}
