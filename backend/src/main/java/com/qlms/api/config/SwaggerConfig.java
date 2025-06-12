package com.qlms.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("QLMS API - Qualification & Learning Management System")
                        .version("v1.0.0")
                        .description("This API provides endpoints for managing qualifications, courses, and user learning paths within the QLMS.")
                        .license(new License().name("Apache 2.0").url("http://springdoc.org")));
    }
}