package com.energoseti.config;

import com.energoseti.security.JwtAuthFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;

@Configuration
@RequiredArgsConstructor
public class FilterConfig {

    private final RateLimitFilter rateLimitFilter;

    /**
     * RateLimitFilter выполняется до JwtAuthFilter.
     */
    @Bean
    public FilterRegistrationBean<RateLimitFilter> rateLimitFilterReg() {
        var reg = new FilterRegistrationBean<>(rateLimitFilter);
        reg.setOrder(Ordered.HIGHEST_PRECEDENCE);
        reg.addUrlPatterns("/api/*");
        return reg;
    }
}
