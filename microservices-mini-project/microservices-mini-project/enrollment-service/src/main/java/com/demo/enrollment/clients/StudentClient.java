package com.demo.enrollment.clients;

import com.demo.enrollment.dtos.StudentDTO;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
@Component
public class StudentClient {
    private final WebClient.Builder webClientBuilder;

    public StudentClient(WebClient.Builder webClientBuilder) {
        this.webClientBuilder = webClientBuilder;
    }

    public StudentDTO getStudentById(Long id) {
        return webClientBuilder.build()
                .get()
                .uri("http://student-service/students/" + id)
                .retrieve()
                .bodyToMono(StudentDTO.class)
                .block();
    }

    public StudentDTO getStudentByCnie(String cnie) {
        return webClientBuilder.build()
                .get()
                .uri("http://student-service/students/cnie/" + cnie)
                .retrieve()
                .bodyToMono(StudentDTO.class)
                .block();
    }
}
