package com.releaseguard.services;

import org.springframework.stereotype.Service;

import com.releaseguard.model.Project;

@Service
public class ProjectService {
    
    public Project getproject(){
        return new Project(1L, "ReleaseGuard", "https://example.com");
    }
}
