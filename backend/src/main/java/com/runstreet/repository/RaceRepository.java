package com.runstreet.repository;

import com.runstreet.entity.Race;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface RaceRepository extends JpaRepository<Race, UUID> {
}
