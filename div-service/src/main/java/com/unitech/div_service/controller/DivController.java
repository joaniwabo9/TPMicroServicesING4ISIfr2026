package com.unitech.div_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DivController {

    @GetMapping("/calculate")
    public double div(@RequestParam double a, @RequestParam double b) {
        if (b == 0) throw new ArithmeticException("Division par zéro");
        return a / b;
    }
}
