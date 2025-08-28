import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { TaskListComponent } from './task-list.component';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fb: FormBuilder;
  let mockTaskService: { getTasks: ReturnType<typeof jest.fn>; addTask: ReturnType<typeof jest.fn> };

  beforeEach(() => {
    fb = new FormBuilder();
    mockTaskService = {
      getTasks: jest.fn(),
      addTask: jest.fn(),
    };
    component = new TaskListComponent(mockTaskService as any, fb);
  });

  it('should load tasks correctly on app startup (ngOnInit)', () => {
    const seededTasks = [
      { id: 1, title: 'Interview prep', completed: false },
      { id: 2, title: 'Write test cases', completed: true },
    ];
    mockTaskService.getTasks.mockReturnValue(of(seededTasks));

    component.ngOnInit();

    expect(mockTaskService.getTasks).toHaveBeenCalledTimes(1);
    expect(component.tasks).toEqual(seededTasks);
  });

  it('should delegate task addition to TaskService', () => {
    component.taskForm.setValue({ title: 'New task' });
    const resetSpy = jest.spyOn(component.taskForm, 'reset');

    component.addTask();

    expect(mockTaskService.addTask).toHaveBeenCalledTimes(1);
    const passedTask = mockTaskService.addTask.mock.calls[0][0];
    expect(passedTask).toMatchObject({ title: 'New task', completed: false });
    expect(typeof passedTask.id).toBe('number');
    expect(resetSpy).toHaveBeenCalled();
  });

  it('should require title and enforce min length of 3', () => {
    const control = component.taskForm.get('title');
    expect(control).toBeTruthy();

    control!.setValue('');
    control!.markAsTouched();
    control!.updateValueAndValidity();
    expect(control!.invalid).toBe(true);

    control!.setValue('ab');
    control!.updateValueAndValidity();
    expect(control!.invalid).toBe(true);    

    control!.setValue('abc');
    control!.updateValueAndValidity();
    expect(control!.invalid).toBe(false);
  });
});


