export const typeDefs = `#graphql
  type User {
    id: ID!
    email: String!
    createdAt: String!
  }

  type AuthResponse {
    success: Boolean!
    message: String!
    user: User
  }

  type Query {
  hello:String!}
   

  type Mutation {
    register(email: String!, password: String!): AuthResponse!
    login(email: String!, password: String!): AuthResponse!
  }
`;