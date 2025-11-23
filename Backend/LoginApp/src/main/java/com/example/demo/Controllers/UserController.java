package com.example.demo.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.User;
import com.example.demo.Service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")//Allow React
public class UserController {

	@Autowired
	private UserService usrserv;

	@PostMapping("/login")
	public Object login(@RequestBody User loginRequest) {
		User usr = usrserv.login(loginRequest.getUsername(), loginRequest.getPassword());

		if (usr != null) {
			return new LoginResponse(usr.getUsername(), usr.getSalary());
		}
		return new ErrorResponse("Invalid username or password");
	}


	class LoginResponse {
		public String username;
		public int salary;

		public LoginResponse(String username, int salary) {
			this.username = username;
			this.salary = salary;
		}
	}

	class ErrorResponse {
		public String message;

		public ErrorResponse(String message) {
			this.message = message;
		}
	}
}
