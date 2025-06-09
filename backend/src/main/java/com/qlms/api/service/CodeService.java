package com.qlms.api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.qlms.api.model.Code;
import com.qlms.api.model.Topic;
import com.qlms.api.model.User;
import com.qlms.api.payload.CodeCreatePayload;
import com.qlms.api.payload.CodeUpdatePayload;
import com.qlms.api.repository.CodeRepository;
import com.qlms.api.repository.TopicRepository;
import com.qlms.api.repository.UserRepository;
import com.qlms.api.response.CreateCodeResponse;
import com.qlms.api.response.GetListOfCodes;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class CodeService {
    @Autowired
    private CodeRepository codeRepo;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TopicRepository topicRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private TopicService topicService;

    public CreateCodeResponse createCode(CodeCreatePayload payload) {
        try {
            Code newCode = new Code();
            newCode.setCodeSnippet(payload.getCodeSnippet());
            newCode.setLanguage(payload.getLanguage());
            newCode.setDescription(payload.getDescription());

            User user = userRepo.findById(payload.getUserId())
                    .orElseThrow(() -> new RuntimeException("Invalid User"));

            if (user.getRole().toString().toUpperCase().equals("ADMIN")) {
                return new CreateCodeResponse(401, null, "You are not a valid user to create code");
            }

            Topic topic = topicRepo.findById(payload.getTopicId())
                    .orElseThrow(() -> new RuntimeException("Invalid Topic"));

            newCode.setUser(user);
            newCode.setTopic(topic);
            codeRepo.save(newCode);

            return new CreateCodeResponse(201, newCode, "Successfully created new code snippet");
        } catch (Exception e) {
            return new CreateCodeResponse(400, null, "Error creating code: " + e.getMessage());
        }
    }

    public CreateCodeResponse getCode(String codeId, HttpServletRequest request) {
        User user = jwtUtil.getUserFromRequest(request);

        Code existingCode = codeRepo.findById(codeId)
                .orElseThrow(() -> new RuntimeException("Invalid Code"));

        if (existingCode.getUser().getId() != user.getId()) {
            return new CreateCodeResponse(403, null, "Not a valid user to access");
        }

        return new CreateCodeResponse(200, existingCode, "Retrieved Successfully");
    }

    public GetListOfCodes getCodes(Long topicId, HttpServletRequest request) {
        Topic topic = topicService.getTopic(topicId);
        User user = jwtUtil.getUserFromRequest(request);
        List<Code> existingCodes = codeRepo.findAllByUserAndTopic(user, topic);

        return new GetListOfCodes(200, existingCodes, "Retrieved Successfully");
    }

    public CreateCodeResponse updateCode(CodeUpdatePayload payload, HttpServletRequest request) {
        String token = jwtUtil.getAccessTokenFromRequest(request);
        String email = jwtUtil.extractEmail(token);

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User doesn't exist"));

        Code existingCode = codeRepo.findById(payload.getCodeId())
                .orElseThrow(() -> new RuntimeException("Invalid Code"));

        if (existingCode.getUser().getId() != user.getId()) {
            return new CreateCodeResponse(403, null, "Not a valid user to edit");
        }

        existingCode.setCodeSnippet(payload.getCodeSnippet());
        existingCode.setLanguage(payload.getLanguage());
        existingCode.setDescription(payload.getDescription());

        codeRepo.save(existingCode);

        return new CreateCodeResponse(200, existingCode, "Successfully Updated");
    }

    public GetListOfCodes getCodesWithFilters(Long userId, Long topicId) {
        try {
            List<Code> codes;
            
            if (userId != null && topicId != null) {
                User user = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
                Topic topic = topicRepo.findById(topicId)
                    .orElseThrow(() -> new RuntimeException("Topic not found"));
                codes = codeRepo.findAllByUserAndTopic(user, topic);
            } 
            else if (userId != null) {
                User user = userRepo.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
                codes = codeRepo.findAllByUser(user);
            }
            else if (topicId != null) {
                Topic topic = topicRepo.findById(topicId)
                    .orElseThrow(() -> new RuntimeException("Topic not found"));
                codes = codeRepo.findAllByTopic(topic);
            }
            else {
                codes = codeRepo.findAll();
            }

            return new GetListOfCodes(200, codes, "Retrieved Successfully");
        } catch (Exception e) {
            return new GetListOfCodes(400, null, "Error: " + e.getMessage());
        }
    }
}