package com.energoseti.repository;

import com.energoseti.entity.UserTariff;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserTariffRepository extends JpaRepository<UserTariff, Long> {

    Optional<UserTariff> findByUserIdAndIsActiveTrue(Long userId);
}
