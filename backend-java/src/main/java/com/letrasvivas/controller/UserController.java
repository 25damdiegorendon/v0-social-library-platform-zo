package com.letrasvivas.controller;

import com.letrasvivas.model.User;
import com.letrasvivas.store.DataStore;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final DataStore store;

    public UserController(DataStore store) {
        this.store = store;
    }

    @GetMapping
    public List<User> getAll() {
        return store.getAllUsers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable String id) {
        return store.getUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public User register(@RequestBody User user) {
        return store.createUser(user);
    }

    @PatchMapping("/{id}/role")
    public ResponseEntity<User> updateRole(@PathVariable String id, @RequestBody Map<String, String> body) {
        return store.updateUserRole(id, body.getOrDefault("role", "lector"))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
