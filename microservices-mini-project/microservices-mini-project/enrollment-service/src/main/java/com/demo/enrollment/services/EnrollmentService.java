package com.demo.enrollment.services;

import com.demo.enrollment.clients.CourseClient;
import com.demo.enrollment.clients.StudentClient;
import com.demo.enrollment.dtos.CourseDTO;
import com.demo.enrollment.dtos.EnrollmentRequest;
import com.demo.enrollment.dtos.EnrollmentResponseDTO;
import com.demo.enrollment.dtos.StudentDTO;
import com.demo.enrollment.entities.Enrollment;
import com.demo.enrollment.repositories.EnrollmentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final StudentClient studentClient;
    private final CourseClient courseClient;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            StudentClient studentClient,
            CourseClient courseClient
    ) {
        this.enrollmentRepository = enrollmentRepository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    public EnrollmentResponseDTO enrollStudent(EnrollmentRequest request) {

        StudentDTO student = studentClient.getStudentById(request.getStudentId());
        CourseDTO course = courseClient.getCourseById(request.getCourseId());

        long count = enrollmentRepository.countByCourseId(request.getCourseId());

        if (count >= 3) {
            throw new RuntimeException("This course already has 3 students");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudentId(request.getStudentId());
        enrollment.setCourseId(request.getCourseId());
        enrollment.setEnrollmentDate(LocalDateTime.now());

        Enrollment saved = enrollmentRepository.save(enrollment);

        return new EnrollmentResponseDTO(
                saved.getId(),
                student.getCnie(),
                course.getTitle(),
                saved.getEnrollmentDate().toString(),
                true
        );
    }

    public List<EnrollmentResponseDTO> getMyEnrollments(Long studentId) {

        StudentDTO student = studentClient.getStudentById(studentId);

        return enrollmentRepository.findByStudentId(studentId)
                .stream()
                .map(enrollment -> {
                    CourseDTO course = courseClient.getCourseById(enrollment.getCourseId());

                    boolean deletable = enrollment.getEnrollmentDate()
                            .isAfter(LocalDateTime.now().minusHours(24));

                    return new EnrollmentResponseDTO(
                            enrollment.getId(),
                            student.getCnie(),
                            course.getTitle(),
                            enrollment.getEnrollmentDate().toString(),
                            deletable
                    );
                })
                .toList();
    }

    public void deleteEnrollment(Long id) {

        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        boolean deletable = enrollment.getEnrollmentDate()
                .isAfter(LocalDateTime.now().minusHours(24));

        if (!deletable) {
            throw new RuntimeException("You cannot delete this enrollment after 24 hours");
        }

        enrollmentRepository.delete(enrollment);
    }
}