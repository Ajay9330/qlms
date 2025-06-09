package com.qlms.api.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.qlms.api.payload.CodeCreatePayload;
import com.qlms.api.payload.CodeUpdatePayload;
import com.qlms.api.response.CreateCodeResponse;
import com.qlms.api.response.GetListOfCodes;
import com.qlms.api.service.CodeService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/code")
public class CodeController {
    
    @Autowired
    private CodeService codeService;

    @PostMapping("/create")
    public ResponseEntity<CreateCodeResponse> addCode(@RequestBody CodeCreatePayload payload) {
        var response = codeService.createCode(payload);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<CreateCodeResponse> updateCode(
            @RequestBody CodeUpdatePayload payload, 
            HttpServletRequest request) {
        var response = codeService.updateCode(payload, request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CreateCodeResponse> getCode(
            @PathVariable String id, 
            HttpServletRequest request) {
        var response = codeService.getCode(id, request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/all/{topicId}")
    public ResponseEntity<GetListOfCodes> getAllCodes(
            @PathVariable Long topicId, 
            HttpServletRequest request) {
        var response = codeService.getCodes(topicId, request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<GetListOfCodes> getAllCodesWithFilters(
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) Long topicId) {
        var response = codeService.getCodesWithFilters(userId, topicId);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}