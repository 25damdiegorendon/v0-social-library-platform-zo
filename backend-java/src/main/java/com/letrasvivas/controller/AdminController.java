package com.letrasvivas.controller;

import com.letrasvivas.model.Excerpt;
import com.letrasvivas.store.DataStore;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DataStore store;

    public AdminController(DataStore store) {
        this.store = store;
    }

    @GetMapping("/excerpts")
    public List<Excerpt> getAllExcerpts() {
        return store.getAllExcerpts();
    }

    @GetMapping("/excerpts/pending")
    public List<Excerpt> getPending() {
        return store.getAllExcerpts().stream()
                .filter(e -> "pendiente".equals(e.getStatus()))
                .toList();
    }

    @PatchMapping("/excerpts/{id}/status")
    public ResponseEntity<Excerpt> updateStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        return store.updateExcerptStatus(id, body.getOrDefault("status", "publicado"))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/excerpts/{id}/featured")
    public ResponseEntity<Excerpt> toggleFeatured(@PathVariable String id) {
        return store.toggleFeatured(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/excerpts/{id}")
    public ResponseEntity<Void> deleteExcerpt(@PathVariable String id) {
        if (store.deleteExcerpt(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
