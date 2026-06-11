package com.aviral.task_manager.TASK;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping // get all
    public List<Task> getTasks(){
        return taskService.get_tasks();
    }

    @GetMapping("/{id}")
    public Task getTaskByID(@PathVariable Long id){
        return taskService.getByID(id);
    }

    @PostMapping // add a task
    public Task addTask(@RequestBody Task task){
        return taskService.createTask(task);
    }

    // update task
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task task){
        return taskService.updateTask(id, task);
    }

    // delete a task
    @DeleteMapping("/{id}")
    public void deletetask(@PathVariable Long id){
         taskService.deleteTask(id);
    }

    // updating the checkmark for is done or not
    @PutMapping("/{id}/toggle")
    public Task toggleTask(@PathVariable Long id ){
        return taskService.toggleTask(id);
    }
}
