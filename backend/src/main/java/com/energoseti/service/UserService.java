package com.energoseti.service;

import com.energoseti.dto.UpdateUserRequest;
import com.energoseti.dto.UserDto;
import com.energoseti.entity.User;
import com.energoseti.exception.ResourceNotFoundException;
import com.energoseti.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserDto getById(Long id) {
        var user = findUser(id);
        return UserDto.from(user);
    }

    public UserDto update(Long id, UpdateUserRequest request) {
        var user = findUser(id);

        if (request.phone() != null) {
            user.setPhone(request.phone());
        }
        if (request.fullName() != null) {
            user.setFullName(request.fullName());
        }
        if (request.address() != null) {
            user.setAddress(request.address());
        }

        user = userRepository.save(user);
        return UserDto.from(user);
    }

    public User findUser(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Пользователь не найден"));
    }
}
