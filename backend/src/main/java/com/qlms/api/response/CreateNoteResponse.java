package com.qlms.api.response;

import com.qlms.api.model.Note;

public record CreateNoteResponse(int statusCode, Note note, String message) {

} 