package com.demo.enrollment.clients;

import com.demo.enrollment.dtos.CourseDTO;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class CourseClient {
    private final WebClient.Builder webClientBuilder;

    public CourseClient(WebClient.Builder webClientBuilder) {
        this.webClientBuilder = webClientBuilder;
    }

    public CourseDTO getCourseById(Long id) {
        return webClientBuilder.build()
                .get()
                .uri("http://course-service/courses/" + id)
                .retrieve()
                .bodyToMono(CourseDTO.class)
                .block();
    }
}
