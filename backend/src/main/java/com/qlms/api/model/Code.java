package com.qlms.api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "codes")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Code {

    @Id
    private String id;

    @Lob
    private String codeSnippet;

    private String language;

    private String description;

    @ManyToOne
    @JoinColumn(name = "topic", referencedColumnName = "id")
    private Topic topic;

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;

}
