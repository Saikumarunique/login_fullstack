package com.example.demo.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.User;
import com.example.demo.Repos.UserRepo;

@Service
public class UserService {

	@Autowired
	private UserRepo usrrepo;

	public User login(String username, String password) {
		return usrrepo.findByUsernameAndPassword(username, password);
	}
}
