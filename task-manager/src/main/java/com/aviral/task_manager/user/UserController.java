package com.aviral.task_manager.user;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class UserController {

    @Autowired
    private UserService service;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user){
        try{
            service.registeruser(user);
            return ResponseEntity.ok("user saved");
        } catch(Exception e) {
            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        return service.verify(user);
    }

    @GetMapping("/hello")
    public String hell(){
        return "hello world this is testing API";
    }
}
