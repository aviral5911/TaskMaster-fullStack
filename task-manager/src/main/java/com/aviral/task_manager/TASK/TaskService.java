package com.aviral.task_manager.TASK;

import com.aviral.task_manager.user.User;
import com.aviral.task_manager.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {

    @Autowired
    private TaskRepository repo;

    @Autowired
    private UserRepository userRepo;

    // 🔹 getting tasks of the specific logged-in user
    public List<Task> get_tasks(){
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        return repo.findByUserUsername(username);
    }

    // getting a specific task by id
    public Task getByID(Long id){
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        Task task =  repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        System.out.println("Current username: " + username);
        System.out.println("Task owner username: " + task.getUser().getUsername());

        if(!task.getUser().getUsername().equals(username)){
            throw new RuntimeException("not allowed");
        }

        return task;
    }

    // 🔹 creating task for the specific logged-in user
    public Task createTask(Task task){
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        User user = userRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        task.setUser(user);
        return repo.save(task);
    }

    // 🔹 deleting the task
    public void deleteTask(Long id){

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Task task = repo.findById(id)
                .orElseThrow(()-> new RuntimeException("This task is not found"));

        if(!task.getUser().getUsername().equals(username)){
            throw new RuntimeException("Not allowed to delete this task");
        }

        repo.delete(task);
    }

    //🔹updating the task
    public Task updateTask(Long id , Task Updatedtask){
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        Task existing_task = repo.findById(id)
                .orElseThrow(()-> new RuntimeException("This task is not found"));

        if(!existing_task.getUser().getUsername().equals(username)){
            throw new RuntimeException("Not allowed to Update this task");
        }

        existing_task.setTitle(Updatedtask.getTitle());
        existing_task.setDescription(Updatedtask.getDescription());

        return repo.save(existing_task);

    }

    public Task toggleTask(Long id) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        Task task = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("task not found"));

        if(!task.getUser().getUsername().equals(username)){
            throw new RuntimeException("not allowed to checkmark this task");
        }
        task.setCompleted(!task.isCompleted());

        return repo.save(task);
    }
}
