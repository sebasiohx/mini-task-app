import { Component, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
  newTaskValue = model<string>('');

  onAddTask = output<string>();

  addTask(){
    if(this.newTaskValue().trim().length > 0){
      this.onAddTask.emit(this.newTaskValue());
      this.newTaskValue.set('');
    }
  }
}
