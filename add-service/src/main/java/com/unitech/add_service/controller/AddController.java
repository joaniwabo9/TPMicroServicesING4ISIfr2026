package com.unitech.add_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AddController {

    @GetMapping("/calculate")
    public double add(@RequestParam double a, @RequestParam double b) {
        return a + b;
    }
}
