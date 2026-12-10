export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
    comments: [Comment!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
  }

  type Comment {
    id: ID!
    text: String!
    author: User!
    post: Post!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type PaginatedPosts {
    items: [Post!]!
    total: Int!
    page: Int!
    limit: Int!
    hasNextPage: Boolean!
  }

  input CreatePostInput {
    title: String!
    content: String!
  }

  input UpdatePostInput {
    title: String
    content: String
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    posts(page: Int = 1, limit: Int = 10): PaginatedPosts!
    post(id: ID!): Post
    me: User
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): Boolean!
  }
`;