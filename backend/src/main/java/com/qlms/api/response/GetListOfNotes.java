package com.qlms.api.response;

import java.util.List;

import com.qlms.api.model.Note;

public record GetListOfNotes(int statusCode, List<Note> notes, String message) {

} 