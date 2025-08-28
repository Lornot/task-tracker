import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
    selector: 'app-task-list',
    templateUrl: './task-list.component.html',
    styleUrls: ['./task-list.component.scss'],
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  taskForm: FormGroup;

  constructor(private taskService: TaskService, private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['']
    });
  }

  ngOnInit() {}

  addTask() {
    const title = this.taskForm.value.title;
    if (title) {
      const newTask: Task = { id: Date.now(), title, completed: false };
      this.tasks.push(newTask);
      this.taskForm.reset();
    }
  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }
}
