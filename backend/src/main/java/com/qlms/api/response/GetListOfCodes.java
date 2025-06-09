package com.qlms.api.response;

import java.util.List;

import com.qlms.api.model.Code;

public record GetListOfCodes(int statusCode, List<Code> codes, String message) {
}