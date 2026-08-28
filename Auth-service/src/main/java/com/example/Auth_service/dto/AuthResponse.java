package com.example.Auth_service.dto;

import java.util.Set;

public class AuthResponse {

    private String token;
    private String type;
    private String username;
    private Set<String> roles;

    public AuthResponse(
            String token,
            String type,
            String username,
            Set<String> roles
    ) {
        this.token = token;
        this.type = type;
        this.username = username;
        this.roles = roles;
    }

    public String getToken() {
        return token;
    }

    public String getType() {
        return type;
    }

    public String getUsername() {
        return username;
    }

    public Set<String> getRoles() {
        return roles;
    }
}