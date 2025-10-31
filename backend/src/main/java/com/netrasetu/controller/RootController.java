package com.netrasetu.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class RootController {

    @GetMapping("/")
    public Map<String, Object> root() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "NetraSetu Backend API");
        response.put("status", "running");
        response.put("endpoints", Map.of(
            "GET /api/logs", "Get all log entries",
            "POST /api/logs", "Create a new log entry",
            "GET /h2-console", "H2 Database Console"
        ));
        return response;
    }
}

