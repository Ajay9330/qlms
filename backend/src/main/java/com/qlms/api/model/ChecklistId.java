package com.qlms.api.model;

import java.io.Serializable;
import java.util.Objects;

public class ChecklistId implements Serializable {

    private String user;
    private Long topic;

    public ChecklistId() {}

    public ChecklistId(String user, Long topic) {
        this.user = user;
        this.topic = topic;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ChecklistId)) return false;
        ChecklistId that = (ChecklistId) o;
        return Objects.equals(user, that.user) && Objects.equals(topic, that.topic);
    }

    @Override
    public int hashCode() {
        return Objects.hash(user, topic);
    }
}
