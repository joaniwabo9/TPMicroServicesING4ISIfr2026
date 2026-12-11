package com.unitech.composite_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@RestController
public class CompositeController {

    @Autowired
    private RestTemplate restTemplate;

    @GetMapping("/calculateAll")
    public Map<String, Double> calculateAll(@RequestParam double a, @RequestParam double b) {
        Map<String, Double> results = new HashMap<>();

        Double add = restTemplate.getForObject(
            "http://add-service/calculate?a=" + a + "&b=" + b, Double.class);
        Double sub = restTemplate.getForObject(
            "http://sub-service/calculate?a=" + a + "&b=" + b, Double.class);
        Double mult = restTemplate.getForObject(
            "http://mult-service/calculate?a=" + a + "&b=" + b, Double.class);
        Double div = restTemplate.getForObject(
            "http://div-service/calculate?a=" + a + "&b=" + b, Double.class);

        results.put("addition", add);
        results.put("soustraction", sub);
        results.put("multiplication", mult);
        results.put("division", div);

        return results;
    }
}
