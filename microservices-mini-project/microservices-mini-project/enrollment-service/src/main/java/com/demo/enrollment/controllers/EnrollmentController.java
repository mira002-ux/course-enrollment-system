package com.demo.enrollment.controllers;

import com.demo.enrollment.dtos.EnrollmentRequest;
import com.demo.enrollment.dtos.EnrollmentResponseDTO;
import com.demo.enrollment.services.EnrollmentService;
import com.demo.enrollment.repositories.EnrollmentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;
    private final EnrollmentRepository enrollmentRepository;

    public EnrollmentController(
            EnrollmentService enrollmentService,
            EnrollmentRepository enrollmentRepository
    ) {
        this.enrollmentService = enrollmentService;
        this.enrollmentRepository = enrollmentRepository;
    }

    @PostMapping
    public EnrollmentResponseDTO enrollStudent(@RequestBody EnrollmentRequest request) {
        return enrollmentService.enrollStudent(request);
    }

    @GetMapping("/student/{studentId}")
    public List<EnrollmentResponseDTO> getMyEnrollments(@PathVariable Long studentId) {
        return enrollmentService.getMyEnrollments(studentId);
    }

    @DeleteMapping("/{id}")
    public String deleteEnrollment(@PathVariable Long id) {
        enrollmentService.deleteEnrollment(id);
        return "Enrollment deleted successfully";
    }

    @GetMapping("/course/{courseId}/count")
    public long countEnrollmentsByCourse(@PathVariable Long courseId) {
        return enrollmentRepository.countByCourseId(courseId);
    }
}