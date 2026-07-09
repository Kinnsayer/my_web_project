package com.energoseti.config;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Component;

/**
 * Простейший rate-limiter на IP:
 * не более 10 запросов в минуту на чувствительные эндпоинты.
 */
@Component
public class RateLimitFilter implements Filter {

    private static final int MAX_REQUESTS = 10;

    private final Map<String, Window> windows = new ConcurrentHashMap<>();

    private record Window(Instant start, int count) {}

    @Override
    public void doFilter(
        ServletRequest request,
        ServletResponse response,
        FilterChain chain
    ) throws IOException, ServletException {
        var httpReq = (jakarta.servlet.http.HttpServletRequest) request;
        var path = httpReq.getRequestURI();

        if (
            path.startsWith("/api/auth/login") ||
            path.startsWith("/api/contacts/feedback")
        ) {
            var ip = request.getRemoteAddr();
            var now = Instant.now();
            var w = windows.compute(ip, (k, v) -> {
                if (v == null || v.start.plusSeconds(60).isBefore(now)) {
                    return new Window(now, 1);
                }
                return new Window(v.start, v.count + 1);
            });

            if (w.count > MAX_REQUESTS) {
                var httpResp = (HttpServletResponse) response;
                httpResp.setStatus(429);
                httpResp.setContentType("application/json");
                httpResp
                    .getWriter()
                    .write(
                        "{\"error\":\"Слишком много запросов. Попробуйте позже.\",\"status\":429}"
                    );
                return;
            }
        }

        chain.doFilter(request, response);
    }
}
