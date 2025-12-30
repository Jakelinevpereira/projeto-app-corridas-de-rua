package com.runstreet.service;

import com.runstreet.entity.Race;
import com.runstreet.entity.Registration;
import com.runstreet.entity.User;
import com.runstreet.repository.RaceRepository;
import com.runstreet.repository.RegistrationRepository;
import com.runstreet.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;

@Service
public class RegistrationService {

    private final RegistrationRepository repository;
    private final UserRepository userRepository;
    private final RaceRepository raceRepository;

    public RegistrationService(RegistrationRepository repository, UserRepository userRepository, RaceRepository raceRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
        this.raceRepository = raceRepository;
    }

    public Registration register(UUID userId, UUID raceId, String tShirtSize, String paymentMethod) {
        // Verifica se já existe registro
        Registration existingRegistration = repository.findAll().stream()
            .filter(r -> r.getUser().getId().equals(userId) && r.getRace().getId().equals(raceId))
            .findFirst()
            .orElse(null);

        if (existingRegistration != null) {
            // Atualiza dados existentes
            existingRegistration.setTShirtSize(tShirtSize);
            existingRegistration.setPaymentMethod(paymentMethod);
            existingRegistration.setPaymentStatus("PAGO");
            return repository.save(existingRegistration);
        }
        
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Race race = raceRepository.findById(raceId).orElseThrow(() -> new RuntimeException("Race not found"));

        Registration registration = new Registration();
        registration.setUser(user);
        registration.setRace(race);
        registration.setTShirtSize(tShirtSize);
        registration.setPaymentMethod(paymentMethod);
        registration.setPaymentStatus("PAGO");
        
        return repository.save(registration);
    }

    public List<Registration> listMyRaces(UUID userId) {
        return repository.findByUserId(userId);
    }
}
