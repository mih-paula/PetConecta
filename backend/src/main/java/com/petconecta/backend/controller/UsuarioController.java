package com.petconecta.backend.controller;

import com.petconecta.backend.dto.AlterarPapelRequest;
import com.petconecta.backend.dto.UsuarioResponse;
import com.petconecta.backend.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@PreAuthorize("hasRole('COORDENADOR')")   // applies to every method in this class
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    // GET /usuarios?nome=mar&page=0&size=10
    @GetMapping
    public Page<UsuarioResponse> listar(
            @RequestParam(required = false) String nome,
            @PageableDefault(size = 10, sort = "nome") Pageable pageable) {
        return usuarioService.listar(nome, pageable);
    }

    // PATCH /usuarios/3/papel   {"papel":"COORDENADOR"}
    @PatchMapping("/{id}/papel")
    public UsuarioResponse alterarPapel(@PathVariable Long id,
                                        @Valid @RequestBody AlterarPapelRequest request) {
        return usuarioService.alterarPapel(id, request.papel());
    }
}