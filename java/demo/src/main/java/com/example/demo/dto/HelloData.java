package com.example.demo.dto;

public class HelloData {
    private String message;

    public HelloData() {}

    public HelloData(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    @Override
    public String toString() {
        return "HelloData{message='" + message + "'}";
    }
}
