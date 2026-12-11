package com.example.sub_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SubController {

    @GetMapping("/calculate")
    public double sub(@RequestParam double a, @RequestParam double b) {
        return a - b;
    }
}
