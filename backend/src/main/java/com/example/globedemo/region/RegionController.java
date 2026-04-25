package com.example.globedemo.region;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/regions")
@CrossOrigin(originPatterns = "*")
public class RegionController {

    private final RegionService regionService;

    public RegionController(RegionService regionService) {
        this.regionService = regionService;
    }

    @GetMapping
    public List<RegionInfo> list(@RequestParam(required = false) String keyword) {
        return regionService.search(keyword);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RegionInfo> detail(@PathVariable String id) {
        return regionService.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/near")
    public ResponseEntity<List<RegionInfo>> near(
            @RequestParam double latitude,
            @RequestParam double longitude,
            @RequestParam(defaultValue = "1.5") double zoom
    ) {
        if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 || zoom < 1.0 || zoom > 2.8) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.ok(regionService.findNear(latitude, longitude, zoom));
    }
}
