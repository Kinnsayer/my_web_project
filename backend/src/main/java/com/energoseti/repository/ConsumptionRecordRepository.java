package com.energoseti.repository;

import com.energoseti.entity.ConsumptionRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ConsumptionRecordRepository extends JpaRepository<ConsumptionRecord, Long> {

    List<ConsumptionRecord> findByUserIdAndHourBetweenOrderByHourAsc(
        Long userId, LocalDateTime from, LocalDateTime to);
}
