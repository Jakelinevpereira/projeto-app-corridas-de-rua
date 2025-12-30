package com.runstreet.service;

import com.runstreet.entity.Race;
import com.runstreet.repository.RaceRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RaceService {

    private final RaceRepository repository;

    public RaceService(RaceRepository repository) {
        this.repository = repository;
    }

    public Race create(Race race) {
        return repository.save(race);
    }

    public List<Race> list() {
        return repository.findAll();
    }
}
