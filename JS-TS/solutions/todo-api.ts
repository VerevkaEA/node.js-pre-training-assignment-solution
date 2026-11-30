import { Todo, NewTodo } from './types';
import {createTodo} from './todo-factory'

export class TodoApi {
  // Task 6 stores todos in a plain array; Task 7 replaces it with InMemoryRepository
  private todos: Todo[] = [];

  async getAll(): Promise<Todo[]> {
    await simulatedLatency();
    return [...this.todos]
  }

  async add(newTodo: NewTodo): Promise<Todo> {
    await simulatedLatency();
    const created=createTodo(newTodo)
    this.todos.push(created)
    return created
  }

  async update(id: number, update: Partial<Omit<Todo, 'id' | 'createdAt'>>): Promise<Todo> {
    await simulatedLatency()
    const index=this.todos.findIndex((todo)=>todo.id===id)
    if(index===-1){
      throw new TodoNotFoundError(id);
    }
    const updatedTodo:Todo={...this.todos[index],...update}
    this.todos[index]=updatedTodo
    return updatedTodo
  }

  async remove(id: number): Promise<void> {
    await simulatedLatency()
    const index = this.todos.findIndex((todo)=>todo.id===id)
    if (index===-1){
      throw new TodoNotFoundError(id)
    }
    this.todos.splice(index, 1);
  }
}

export class TodoNotFoundError extends Error{
  readonly id: number
  constructor(id:number){
    super(`Todo with id ${id} not found`)
    this.name = 'TodoNotFoundError'
    this.id = id
  }
}

function simulatedLatency():Promise<void>{
  const ms = 300 + Math.floor(Math.random() * 301);
  return new Promise<void>((resolve)=>setTimeout(resolve,ms))
}
