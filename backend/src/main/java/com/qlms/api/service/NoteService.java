package com.qlms.api.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Note;
import com.qlms.api.model.Role;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;
import com.qlms.api.payload.NoteCreatePayload;
import com.qlms.api.payload.NoteUpdatePayload;
import com.qlms.api.repository.NoteRepository;
import com.qlms.api.repository.TopicRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.CreateNoteResponse;
import com.qlms.api.response.GetListOfNotes;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class NoteService {
    
    @Autowired
    private NoteRepository noteRepo;

    @Autowired
    private JwtUtil jwtUtil;


    @Autowired
    private TopicRepository topicRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private TopicService topicService;

    public CreateNoteResponse createNote(NoteCreatePayload payload) {
        
        Note newNote = new Note();
        newNote.setTitle(payload.getTitle());
        newNote.setNote(payload.getNote());

        User user = userRepo.findById(payload.getUserId()).orElseThrow(
            () -> new RuntimeException("Invalid User")
        );

        if(user.getRole().toString().toUpperCase().equals("ADMIN")) {
            return new CreateNoteResponse(401, null, "You are not a valid user to create note");
        }

        Topic topic = topicRepo.findById(payload.getTopicId()).orElseThrow(
            () -> new RuntimeException("Invalid Topic")
        );

        newNote.setUser(user);
        newNote.setTopic(topic);
        noteRepo.save(newNote);

        return new CreateNoteResponse(201, newNote, "Successfully created new note");

    }

    public CreateNoteResponse getNote(String noteId, HttpServletRequest request) {

        User user = jwtUtil.getUserFromRequest(request);
        
        Note existingNote = noteRepo.findById(noteId).orElseThrow(
            () -> new RuntimeException("Invalid Note")
        );


        if(existingNote.getUser().getId() != user.getId()) {
            return new CreateNoteResponse(403, null, "Not a valid user to access");
        }

        return new CreateNoteResponse(200, existingNote, "Retrived Successfully");

    }

    public GetListOfNotes getNotes(Long topicId, HttpServletRequest request) {

        Topic topic = topicService.getTopic(topicId);

        User user = jwtUtil.getUserFromRequest(request);
        List<Note> existingNotes = noteRepo.findAllByUserAndTopic(user, topic);

        return new GetListOfNotes(200, existingNotes, "Retrived Successfully");

    }

    public CreateNoteResponse updateNote(NoteUpdatePayload payload, HttpServletRequest request) {

        String token = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(token);

        User user = userRepo.findByEmail(email).orElseThrow(
            () -> new RuntimeException("User doesn't exist")
        );
        
        Note existingNote = noteRepo.findById(payload.getId()).orElseThrow(
            () -> new RuntimeException("Invalid Note")
        );


        if(existingNote.getUser().getId() != user.getId()) {
            return new CreateNoteResponse(403, null, "Not a valid user to edit");
        }

        existingNote.setTitle(payload.getTitle());
        existingNote.setNote(payload.getNote());

        noteRepo.save(existingNote);

        return new CreateNoteResponse(200, existingNote, "Successfully Updated");

    }

public GetListOfNotes getNotesWithFilters(Long userId, Long topicId) {
    try {
        List<Note> notes = new ArrayList<>();
        Topic topic = null;
        if (topicId != null) {
            topic = topicRepo.findById(topicId)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
        }
        if (userId != null) {
            User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
            Role role = user.getRole();
            if (role == Role.STUDENT) {
                if (topic != null) {
                    notes.addAll(noteRepo.findAllByUserAndTopic(user, topic));
                    User teacher = topic.getCourse().getTeacher();
                    if (teacher != null) {
                        notes.addAll(noteRepo.findAllByUserAndTopic(teacher, topic));
                    }
                } else {
                    notes.addAll(noteRepo.findAllByUser(user));
                    notes.addAll(noteRepo.findAllByUserRole(Role.TEACHER));
                }
            } else if (role == Role.TEACHER) {
                if (topic != null) {
                    notes.addAll(noteRepo.findAllByUserRoleAndTopic(Role.TEACHER, topic));
                } else {
                    notes.addAll(noteRepo.findAllByUserRole(Role.TEACHER));
                }
            } else {
                if (topic != null) {
                    notes = noteRepo.findAllByTopic(topic);
                } else {
                    notes = noteRepo.findAll();
                }
            }
        } else if (topic != null) {
            notes = noteRepo.findAllByTopic(topic);
        } else {
            notes = noteRepo.findAll();
        }
        notes = notes.stream().distinct().collect(Collectors.toList());
        return new GetListOfNotes(200, notes, "Retrieved Successfully");
    } catch (Exception e) {
        return new GetListOfNotes(400, null, "Error: " + e.getMessage());
    }
}

}
