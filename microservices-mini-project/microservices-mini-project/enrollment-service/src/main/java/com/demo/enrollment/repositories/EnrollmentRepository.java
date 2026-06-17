package com.demo.enrollment.repositories;

import com.demo.enrollment.entities.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    long countByCourseId(Long courseId);

    List<Enrollment> findByStudentId(Long studentId);

}