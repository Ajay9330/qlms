package com.qlms.api.response;

import java.util.List;

import com.qlms.api.model.Checklist;

public record GetListOfCheckLists(int statusCode, List<Checklist> codes, String message) {
} 
