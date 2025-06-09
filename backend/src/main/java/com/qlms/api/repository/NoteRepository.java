
package com.qlms.api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.qlms.api.model.Note;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;

public interface NoteRepository extends JpaRepository<Note, String> {

    List<Note> findAllByUserAndTopic(User user, Topic topic);

    List<Note> findAllByUser(User user);

    List<Note> findAllByTopic(Topic topic);
}
