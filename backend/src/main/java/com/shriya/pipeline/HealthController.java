package com.shriya.pipeline;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class HealthController {

    @GetMapping("/health")
    public String health() {
        return "Application is running fine 🚀";
    }

    @GetMapping("/")
    public String home() {
        return "Welcome to Pipeline Application";
    }
}
