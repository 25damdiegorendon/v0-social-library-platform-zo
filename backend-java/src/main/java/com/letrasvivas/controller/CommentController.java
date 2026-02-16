package com.letrasvivas.controller;

import com.letrasvivas.model.Comment;
import com.letrasvivas.store.DataStore;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/excerpts/{excerptId}/comments")
public class CommentController {

    private final DataStore store;

    public CommentController(DataStore store) {
        this.store = store;
    }

    @GetMapping
    public List<Comment> getComments(@PathVariable String excerptId) {
        return store.getCommentsByExcerpt(excerptId);
    }

    @PostMapping
    public Comment addComment(@PathVariable String excerptId, @RequestBody Comment comment) {
        return store.addComment(excerptId, comment);
    }
}
