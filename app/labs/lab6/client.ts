import axios from "axios";

export const LAB6_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000"}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
export type Todo = {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
};

export const readStatus = async () =>
  (await axios.get(`${LAB6_API}/status`)).data;
export const findTodos = async (completedOnly: boolean) => {
  const params = completedOnly ? { completed: true } : {};
  return (await axios.get<Todo[]>(TODOS_API, { params })).data;
};
export const findTodoById = async (id: string) =>
  (await axios.get<Todo>(`${TODOS_API}/${id}`)).data;
export const createTodo = (title: string) =>
  axios.post(TODOS_API, { title, completed: false });
export const setCompleted = (id: string, completed: boolean) =>
  axios.put(`${TODOS_API}/${id}`, { completed });
export const deleteTodo = (id: string) => axios.delete(`${TODOS_API}/${id}`);
