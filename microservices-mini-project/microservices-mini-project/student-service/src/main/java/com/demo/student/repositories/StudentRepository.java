package com.demo.student.repositories;

import com.demo.student.entities.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByCnie(String cnie);
    Optional<Student> findByEmailAndPassword(String email, String password);
}