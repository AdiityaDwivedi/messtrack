package com.aditya.messtrack.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginDTO {

    @NotBlank(message = "Email or username cannot be empty")
    private String email;

    @NotBlank(message = "Password cannot be empty")
    private String password;
}
