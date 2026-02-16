package com.letrasvivas.controller;

import com.letrasvivas.model.Excerpt;
import com.letrasvivas.store.DataStore;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/excerpts")
public class ExcerptController {

    private final DataStore store;

    public ExcerptController(DataStore store) {
        this.store = store;
    }

    @GetMapping
    public List<Excerpt> getAll(
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "recent") String sort) {

        List<Excerpt> result = store.getAllExcerpts().stream()
                .filter(e -> "publicado".equals(e.getStatus()))
                .filter(e -> genre == null || genre.isEmpty() || e.getGenre().equals(genre))
                .filter(e -> search == null || search.isEmpty()
                        || e.getTitle().toLowerCase().contains(search.toLowerCase())
                        || e.getAuthor().toLowerCase().contains(search.toLowerCase())
                        || e.getTags().stream().anyMatch(t -> t.toLowerCase().contains(search.toLowerCase())))
                .collect(Collectors.toList());

        switch (sort) {
            case "score" -> result.sort(Comparator.comparingDouble(
                    (Excerpt e) -> (e.getCommunityScore() + e.getCuratorScore()) / 2.0).reversed());
            case "trending" -> result.sort(Comparator.comparingInt(Excerpt::getCommentCount).reversed());
            default -> result.sort(Comparator.comparing(Excerpt::getCreatedAt).reversed());
        }

        return result;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Excerpt> getById(@PathVariable String id) {
        return store.getExcerptById(id)
                .map(e -> {
                    e.setViewCount(e.getViewCount() + 1);
                    return ResponseEntity.ok(e);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Excerpt create(@RequestBody Excerpt excerpt) {
        return store.createExcerpt(excerpt);
    }

    @GetMapping("/featured")
    public List<Excerpt> getFeatured() {
        return store.getAllExcerpts().stream()
                .filter(Excerpt::isFeatured)
                .collect(Collectors.toList());
    }

    @PostMapping("/{id}/rate/community")
    public ResponseEntity<Excerpt> rateCommunity(@PathVariable String id, @RequestBody Map<String, Double> body) {
        return store.rateCommunity(id, body.getOrDefault("score", 0.0))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/rate/curator")
    public ResponseEntity<Excerpt> rateCurator(@PathVariable String id, @RequestBody Map<String, Double> body) {
        return store.rateCurator(id, body.getOrDefault("score", 0.0))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
