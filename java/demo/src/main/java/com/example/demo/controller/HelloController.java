package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.services.ServiceHandler;
import com.example.demo.dto.HelloData;

@RestController
public class HelloController {

    private final ServiceHandler serviceHandler;
    private final UserRepository userRepository;

    public HelloController(ServiceHandler serviceHandler, UserRepository userRepository) {
        this.serviceHandler = serviceHandler;
        this.userRepository = userRepository;
    }

    @GetMapping("/submit")
    public String handleSubmit(@ModelAttribute("data") HelloData message) {
        return serviceHandler.handleSubmit(message);
    }

    @GetMapping("/users/{id})")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id);
    }
}
