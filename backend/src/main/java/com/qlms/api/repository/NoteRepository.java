
package com.qlms.api.repository;

import com.qlms.api.model.Note;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface NoteRepository extends JpaRepository<Note, String>{
    
    List<Note> findAllByUserAndTopic(User user, Topic topic);
    
}
