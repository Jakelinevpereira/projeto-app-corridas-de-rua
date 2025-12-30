package com.runstreet.repository;

import com.runstreet.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface RegistrationRepository extends JpaRepository<Registration, UUID> {
    List<Registration> findByUserId(UUID userId);
    boolean existsByUserIdAndRaceId(UUID userId, UUID raceId);
}
