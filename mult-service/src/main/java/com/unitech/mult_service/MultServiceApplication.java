package com.unitech.mult_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class MultServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MultServiceApplication.class, args);
    }
}
