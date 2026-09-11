package com.releaseguard.controller;

import com.releaseguard.model.Project;
import com.releaseguard.services.ProjectService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class projectcontroller {

    private final ProjectService projectService;

    @GetMapping("/project")
    public 
}
