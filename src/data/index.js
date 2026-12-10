export const users = [
  { id: "1", name: "Alice", email: "alice@example.com", password: "password123" },
  { id: "2", name: "Bob",   email: "bob@example.com",   password: "password123" },
];

export const posts = [
  { id: "1", title: "Hello GraphQL",  content: "Premier article",  authorId: "1" },
  { id: "2", title: "Apollo Server",  content: "Tutoriel Apollo",  authorId: "1" },
  { id: "3", title: "Node.js tips",   content: "Astuces Node",     authorId: "2" },
];

export const comments = [
  { id: "1", text: "Super article !",  postId: "1", authorId: "2" },
  { id: "2", text: "Merci du partage", postId: "1", authorId: "1" },
  { id: "3", text: "Très utile",       postId: "3", authorId: "1" },
];