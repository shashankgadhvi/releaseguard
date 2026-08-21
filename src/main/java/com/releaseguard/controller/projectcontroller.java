package com.releaseguard.controller;

import com.releaseguard.model.Project;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class projectcontroller {
    @GetMapping("/api/projects")
    public Project getproject(){
        return new Project(
            1L,
            "Payment API",
            "https://api.example.com"
        );
    }
}
