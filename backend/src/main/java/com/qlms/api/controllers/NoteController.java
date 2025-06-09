package com.qlms.api.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.payload.NoteCreatePayload;
import com.qlms.api.payload.NoteUpdatePayload;
import com.qlms.api.response.CreateNoteResponse;
import com.qlms.api.response.GetListOfNotes;
import com.qlms.api.service.NoteService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/note")
public class NoteController {
    
    @Autowired
    private NoteService noteService;

    @PostMapping("/create")
    public ResponseEntity<CreateNoteResponse> addNote(@RequestBody NoteCreatePayload payload) {
        var response = noteService.createNote(payload);
        return new ResponseEntity<CreateNoteResponse>(response, HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<CreateNoteResponse> updateNote(@RequestBody NoteUpdatePayload payload, HttpServletRequest request) {
        var response = noteService.updateNote(payload, request);
        return new ResponseEntity<CreateNoteResponse>(response, HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CreateNoteResponse> getNote(@PathVariable String id, HttpServletRequest request) {

        var response = noteService.getNote(id, request);
        return new ResponseEntity<CreateNoteResponse>(response, HttpStatus.OK);
    }

    @GetMapping("/all/{topicId}")
    public ResponseEntity<GetListOfNotes> getAllNotes(@PathVariable Long topicId, HttpServletRequest request) {

        var response = noteService.getNotes(topicId, request);
        return new ResponseEntity<GetListOfNotes>(response, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<GetListOfNotes> getAllNotesWithFilters(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) Long topicId) {
        var response = noteService.getNotesWithFilters(userId, topicId);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
