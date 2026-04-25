package com.example.globedemo.region;

import java.util.List;

public class RegionInfo {

    private final String id;
    private final String name;
    private final String englishName;
    private final String type;
    private final double latitude;
    private final double longitude;
    private final double revealZoom;
    private final String summary;
    private final List<String> customs;
    private final List<String> foods;
    private final String bestSeason;
    private final List<String> tags;

    public RegionInfo(
            String id,
            String name,
            String englishName,
            String type,
            double latitude,
            double longitude,
            double revealZoom,
            String summary,
            List<String> customs,
            List<String> foods,
            String bestSeason,
            List<String> tags
    ) {
        this.id = id;
        this.name = name;
        this.englishName = englishName;
        this.type = type;
        this.latitude = latitude;
        this.longitude = longitude;
        this.revealZoom = revealZoom;
        this.summary = summary;
        this.customs = customs;
        this.foods = foods;
        this.bestSeason = bestSeason;
        this.tags = tags;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEnglishName() {
        return englishName;
    }

    public String getType() {
        return type;
    }

    public double getLatitude() {
        return latitude;
    }

    public double getLongitude() {
        return longitude;
    }

    public double getRevealZoom() {
        return revealZoom;
    }

    public String getSummary() {
        return summary;
    }

    public List<String> getCustoms() {
        return customs;
    }

    public List<String> getFoods() {
        return foods;
    }

    public String getBestSeason() {
        return bestSeason;
    }

    public List<String> getTags() {
        return tags;
    }
}
