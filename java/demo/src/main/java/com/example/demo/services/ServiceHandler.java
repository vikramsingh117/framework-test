package com.example.demo.services;

import org.springframework.stereotype.Service;
import com.example.demo.dto.HelloData;

@Service
public class ServiceHandler implements HelloInterface {

    @Override
    public String handleSubmit(HelloData helloData) {
        System.out.println("ServiceHandler.handleSubmit called with: " + helloData);
        return "Data processed: " + helloData;
    }

}
