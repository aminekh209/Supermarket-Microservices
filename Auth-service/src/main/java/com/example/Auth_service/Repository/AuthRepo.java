package com.example.Auth_service.Repository;

import com.example.Auth_service.entities.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AuthRepo extends JpaRepository<Users, Long> {
    // Custom query to find a user by their username
    Optional<Users> findByUsername(String username);
    Optional<Users> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}