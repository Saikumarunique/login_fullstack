package com.example.demo.Repos;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Entity.User;

public interface UserRepo extends JpaRepository<User, Integer> {

    User findByUsernameAndPassword(String username, String password); // ✅ semicolon added

}
