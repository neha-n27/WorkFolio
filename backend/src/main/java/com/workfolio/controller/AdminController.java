
package com.workfolio.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.workfolio.dto.RegisterRequest;
import com.workfolio.service.AdminService;
import com.workfolio.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final AuthService authService;

    public AdminController(AdminService adminService, AuthService authService) {
        this.adminService = adminService;
        this.authService = authService;
    }

    // Create another Admin account
    @PostMapping("/create-admin")
    public ResponseEntity<String> createAdmin(
            @Valid @RequestBody RegisterRequest request) {

        String response = adminService.createAdmin(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PostMapping("/invitations/resend")
    public ResponseEntity<String> resendInvitation(
            @RequestParam String companyEmail) {

        try {
            authService.resendEmployeeInvitation(companyEmail);
        } catch (ResponseStatusException exception) {
            return ResponseEntity.status(exception.getStatusCode())
                    .body("Activation email delivery failed; the existing invitation was not changed.");
        }

        return ResponseEntity.ok("Activation invitation email sent.");
    }
}
