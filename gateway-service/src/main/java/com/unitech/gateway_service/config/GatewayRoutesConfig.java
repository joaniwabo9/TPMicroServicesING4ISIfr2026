package com.unitech.gateway_service.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.function.RouterFunction;
import org.springframework.web.servlet.function.ServerResponse;

import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.stripPrefix;
import static org.springframework.cloud.gateway.server.mvc.filter.LoadBalancerFilterFunctions.lb;
import static org.springframework.cloud.gateway.server.mvc.handler.GatewayRouterFunctions.route;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.web.servlet.function.RequestPredicates.path;

@Configuration
public class GatewayRoutesConfig {

    @Bean
    public RouterFunction<ServerResponse> gatewayRoutes() {
        return route("add_service")
                .route(path("/add/**"), http())
                .before(stripPrefix(1))
                .filter(lb("add-service"))
                .build()

                .and(route("sub_service")
                        .route(path("/sub/**"), http())
                        .before(stripPrefix(1))
                        .filter(lb("sub-service"))
                        .build())

                .and(route("mult_service")
                        .route(path("/mult/**"), http())
                        .before(stripPrefix(1))
                        .filter(lb("mult-service"))
                        .build())

                .and(route("div_service")
                        .route(path("/div/**"), http())
                        .before(stripPrefix(1))
                        .filter(lb("div-service"))
                        .build())

                .and(route("composite_service")
                        .route(path("/composite/**"), http())
                        .before(stripPrefix(1))
                        .filter(lb("composite-service"))
                        .build());
    }
}
