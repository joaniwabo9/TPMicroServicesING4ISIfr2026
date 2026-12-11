package com.unitech.mult_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MultController {

    @GetMapping("/calculate")
    public double mult(@RequestParam double a, @RequestParam double b) {
        return a * b;
    }
}
