package com.petconecta.backend.controller;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.repository.UsuarioRepository;
import com.petconecta.backend.service.UsuarioService;
import com.petconecta.backend.dto.UsuarioResponse;
import com.petconecta.backend.dto.RegistroRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
public class UsuarioController {

}

