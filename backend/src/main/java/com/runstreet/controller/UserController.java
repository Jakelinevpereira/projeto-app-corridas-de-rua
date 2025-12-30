package com.runstreet.controller;

import com.runstreet.entity.User;
import com.runstreet.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        return ResponseEntity.ok(service.register(user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<User> user = service.findByEmail(loginRequest.email());
        
        if (user.isPresent()) {
            // Verifica senha
            if (service.checkPassword(user.get(), loginRequest.password())) {
                return ResponseEntity.ok(user.get());
            }
        }
        return ResponseEntity.status(401).body("Email ou senha inválidos");
    }

    public record LoginRequest(String email, String password) {}
}
