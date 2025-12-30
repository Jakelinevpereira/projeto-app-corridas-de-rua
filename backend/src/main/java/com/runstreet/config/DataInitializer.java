package com.runstreet.config;

import com.runstreet.entity.Race;
import com.runstreet.repository.RaceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDate;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner loadData(RaceRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                createRace(repository, "Corrida 3km", new BigDecimal("3"), new BigDecimal("59.90"));
                createRace(repository, "Corrida 5km", new BigDecimal("5"), new BigDecimal("79.90"));
                createRace(repository, "Corrida 10km", new BigDecimal("10"), new BigDecimal("99.90"));
            }
        };
    }

    private void createRace(RaceRepository repository, String name, BigDecimal distance, BigDecimal price) {
        Race race = new Race();
        race.setName(name);
        race.setDistanceKm(distance);
        race.setPrice(price);
        race.setCity("São Paulo");
        race.setDate(LocalDate.of(2025, 5, 15));
        repository.save(race);
    }
}
