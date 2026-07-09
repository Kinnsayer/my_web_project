package com.energoseti.repository;

import com.energoseti.entity.TariffBasket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TariffBasketRepository extends JpaRepository<TariffBasket, Long> {

    List<TariffBasket> findByIsActiveTrue();

    Optional<TariffBasket> findBySlugAndIsActiveTrue(String slug);
}
