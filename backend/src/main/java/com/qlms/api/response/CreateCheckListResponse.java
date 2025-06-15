package com.qlms.api.response;

import com.qlms.api.model.Checklist;

public record CreateCheckListResponse(int statusCode, Checklist checklist, String message) {
}   
