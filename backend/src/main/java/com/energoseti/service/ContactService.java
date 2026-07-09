package com.energoseti.service;

import com.energoseti.dto.FeedbackRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class ContactService {

    public void sendFeedback(FeedbackRequest request) {
        // Заглушка: в реальном проекте — отправка через Spring Mail
        log.info("Обратная связь получена: subject={}, email={}, message={}",
            request.subject(), request.email(), request.message().substring(0, Math.min(100, request.message().length())));
    }
}
