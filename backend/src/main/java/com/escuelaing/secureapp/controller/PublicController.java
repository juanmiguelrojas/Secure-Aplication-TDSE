package com.escuelaing.secureapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@CrossOrigin(origins = "*")
public class PublicController {

    /**
     * Endpoint público - sin autenticación
     */
    @GetMapping("/hello")
    public ResponseEntity<String> helloPublic() {
        return ResponseEntity.ok("¡Hola! Este es un endpoint público sin requiere autenticación.");
    }

    /**
     * Endpoint público con mensaje
     */
    @GetMapping("/message")
    public ResponseEntity<String> publicMessage() {
        return ResponseEntity.ok("Mensaje público - accesible para todos");
    }
}
