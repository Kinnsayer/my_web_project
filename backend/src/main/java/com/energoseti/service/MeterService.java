package com.energoseti.service;

import com.energoseti.dto.MeterReadingDto;
import com.energoseti.dto.MeterReadingRequest;
import com.energoseti.entity.MeterReading;
import com.energoseti.entity.User;
import com.energoseti.repository.MeterReadingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MeterService {

    private final MeterReadingRepository meterRepo;

    public List<MeterReadingDto> getHistory(User user) {
        return meterRepo.findByUserIdOrderBySubmittedAtDesc(user.getId()).stream()
            .map(r -> new MeterReadingDto(r.getId(), r.getValue(), r.getSubmittedAt()))
            .toList();
    }

    public MeterReadingDto getLast(User user) {
        var reading = meterRepo.findTopByUserIdOrderBySubmittedAtDesc(user.getId());
        if (reading == null) return null;
        return new MeterReadingDto(reading.getId(), reading.getValue(), reading.getSubmittedAt());
    }

    public MeterReadingDto submit(User user, MeterReadingRequest request) {
        var reading = MeterReading.builder()
            .user(user)
            .value(request.value())
            .build();
        reading = meterRepo.save(reading);
        return new MeterReadingDto(reading.getId(), reading.getValue(), reading.getSubmittedAt());
    }
}
