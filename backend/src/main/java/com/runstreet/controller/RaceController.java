package com.runstreet.controller;

import com.runstreet.entity.Race;
import com.runstreet.service.RaceService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/races")
public class RaceController {

    private final RaceService service;

    public RaceController(RaceService service) {
        this.service = service;
    }

    @PostMapping
    public Race create(@RequestBody Race race) {
        return service.create(race);
    }

    @GetMapping
    public List<Race> list() {
        return service.list();
    }
}
