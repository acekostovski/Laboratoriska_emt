package mk.ukim.finki.wp.emtlab.model.dto;


import mk.ukim.finki.wp.emtlab.model.enums.State;

public record BookQualityStatsDto(
        State state,
        Long count
) {
}