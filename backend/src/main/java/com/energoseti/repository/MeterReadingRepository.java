package com.energoseti.repository;

import com.energoseti.entity.MeterReading;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MeterReadingRepository extends JpaRepository<MeterReading, Long> {

    List<MeterReading> findByUserIdOrderBySubmittedAtDesc(Long userId);

    MeterReading findTopByUserIdOrderBySubmittedAtDesc(Long userId);
}
