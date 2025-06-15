package com.qlms.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.qlms.api.model.Note;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;
import com.qlms.api.model.Role;

public interface NoteRepository extends JpaRepository<Note, String> {

    List<Note> findAllByUserAndTopic(User user, Topic topic);

    List<Note> findAllByUser(User user);

    List<Note> findAllByTopic(Topic topic);

    // Find all notes by users with a specific role (e.g., Role.TEACHER)
    @Query("SELECT n FROM Note n WHERE n.user.role = :role")
    List<Note> findAllByUserRole(Role role);

    // Find all notes by users with a specific role and topic
    @Query("SELECT n FROM Note n WHERE n.user.role = :role AND n.topic = :topic")
    List<Note> findAllByUserRoleAndTopic(Role role, Topic topic);
}
