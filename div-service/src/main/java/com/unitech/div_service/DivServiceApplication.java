package com.unitech.div_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class DivServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(DivServiceApplication.class, args);
    }
}
