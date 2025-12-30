package com.runstreet.controller;

import com.runstreet.entity.Registration;
import com.runstreet.service.RegistrationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/registrations")
public class RegistrationController {

    private final RegistrationService service;

    public RegistrationController(RegistrationService service) {
        this.service = service;
    }

    @PostMapping
    public Registration register(@RequestBody RegistrationRequest request) {
        return service.register(
            request.userId(), 
            request.raceId(), 
            request.tShirtSize(),
            request.paymentMethod()
        );
    }

    @GetMapping("/my-races/{userId}")
    public List<Registration> listMyRaces(@PathVariable UUID userId) {
        return service.listMyRaces(userId);
    }

    public record RegistrationRequest(UUID userId, UUID raceId, String tShirtSize, String paymentMethod) {}
}
