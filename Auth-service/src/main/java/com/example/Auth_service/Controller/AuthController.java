package com.example.Auth_service.Controller;

import com.example.Auth_service.entities.Users;
import com.example.Auth_service.Repository.AuthRepo;
import com.example.Auth_service.utils.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthRepo authRepo;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody Users request
    ) {

        Optional<Users> optionalUser =
                authRepo.findByUsername(request.getUsername());

        if (optionalUser.isPresent()) {

            Users user = optionalUser.get();

            if (passwordEncoder.matches(
                    request.getPassword(),
                    user.getPassword()
            )) {

                String token =
                        jwtUtil.generateToken(user);

                return ResponseEntity.ok(token);
            }
        }

        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Invalid credentials");
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody Users newUser
    ) {

        newUser.setPassword(
                passwordEncoder.encode(
                        newUser.getPassword()
                )
        );

        authRepo.save(newUser);

        return ResponseEntity.ok(
                "User registered successfully!"
        );
    }
}