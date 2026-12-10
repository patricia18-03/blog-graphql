import { users, posts, comments } from "./data/index.js";
import { generateToken, requireAuth } from "./auth.js";

let nextPostId = 4;

export const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find(u => u.id === id),

    posts: (_, { page = 1, limit = 10 }) => {
      const start = (page - 1) * limit;
      const items = posts.slice(start, start + limit);
      return {
        items,
        total: posts.length,
        page,
        limit,
        hasNextPage: start + limit < posts.length,
      };
    },

    post: (_, { id }) => posts.find(p => p.id === id),
    me: (_, __, { user }) => user,
  },

  Mutation: {
    login: (_, { email, password }) => {
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) throw new Error("Identifiants invalides");
      return { token: generateToken(user), user };
    },

    createPost: (_, { input }, ctx) => {
      const user = requireAuth(ctx);
      const post = {
        id: String(nextPostId++),
        title: input.title,
        content: input.content,
        authorId: user.id,
      };
      posts.push(post);
      return post;
    },

    updatePost: (_, { id, input }, ctx) => {
      const user = requireAuth(ctx);
      const post = posts.find(p => p.id === id);
      if (!post) throw new Error("Post introuvable");
      if (post.authorId !== user.id) throw new Error("Non autorisé");
      if (input.title !== undefined) post.title = input.title;
      if (input.content !== undefined) post.content = input.content;
      return post;
    },

    deletePost: (_, { id }, ctx) => {
      const user = requireAuth(ctx);
      const idx = posts.findIndex(p => p.id === id);
      if (idx === -1) throw new Error("Post introuvable");
      if (posts[idx].authorId !== user.id) throw new Error("Non autorisé");
      posts.splice(idx, 1);
      return true;
    },
  },

  Post: {
    author: (post, _, { loaders }) => loaders.user.load(post.authorId),
    comments: (post) => comments.filter(c => c.postId === post.id),
  },

  Comment: {
    author: (comment, _, { loaders }) => loaders.user.load(comment.authorId),
    post: (comment) => posts.find(p => p.id === comment.postId),
  },

  User: {
    posts: (user) => posts.filter(p => p.authorId === user.id),
    comments: (user) => comments.filter(c => c.authorId === user.id),
  },
};