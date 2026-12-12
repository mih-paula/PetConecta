package com.petconecta.backend.controller;

import com.petconecta.backend.dto.AnimalRequest;
import com.petconecta.backend.dto.AnimalResponse;
import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.service.AnimalService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/animais")
public class AnimalController {

    private final AnimalService animalService;

    public AnimalController(AnimalService animalService) {
        this.animalService = animalService;
    }

    // GET /animais?tipo=gato&page=0&size=10
    @GetMapping
    public Page<AnimalResponse> listar(
            @RequestParam(required = false) String tipo,
            @RequestParam(required = false) String nome,
            @PageableDefault(size = 10, sort = "nome") Pageable pageable) {
        return animalService.listar(tipo, nome, pageable);
    }

    // GET /animais/disponiveis
    @GetMapping("/disponiveis")
    public Page<AnimalResponse> listarDisponiveis(
            @PageableDefault(size = 10, sort = "nome") Pageable pageable) {
        return animalService.listarDisponiveisParaAdocao(pageable);
    }

    // GET /animais/5
    @GetMapping("/{id}")
    public AnimalResponse buscarPorId(@PathVariable Long id) {
        return animalService.buscarPorId(id);
    }

    // POST /animais
    @PostMapping
    public ResponseEntity<AnimalResponse> criar(
            @Valid @RequestBody AnimalRequest request,
            @AuthenticationPrincipal UsuarioDetails usuario) {
        AnimalResponse criado = animalService.criar(request, usuario.getId());
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(criado.id()).toUri();
        return ResponseEntity.created(location).body(criado);
    }

    // PUT /animais/5
    @PutMapping("/{id}")
    public AnimalResponse atualizar(
            @PathVariable Long id,
            @Valid @RequestBody AnimalRequest request,
            @AuthenticationPrincipal UsuarioDetails usuario) {
        return animalService.atualizar(id, request, usuario.getId());
    }
}