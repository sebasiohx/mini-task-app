import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { TaskForm } from "./components/task-form/task-form";

@Component({
  selector: 'app-root',
  imports: [TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = signal('');
  taskList: string[] = [];

  onTaskAdded(newTask:string){
    this.taskList.push(newTask)
    this.title.set('');
  }
}
