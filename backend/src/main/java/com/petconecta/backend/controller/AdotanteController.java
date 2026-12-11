package com.petconecta.backend.controller;

import com.petconecta.backend.dto.AdotanteRequest;
import com.petconecta.backend.dto.AdotanteResponse;
import com.petconecta.backend.service.AdotanteService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/adotantes")
@PreAuthorize("hasRole('COORDENADOR')")
public class AdotanteController {

    private final AdotanteService adotanteService;

    public AdotanteController(AdotanteService adotanteService) {
        this.adotanteService = adotanteService;
    }

    @GetMapping
    public Page<AdotanteResponse> listar(  //usa o nome do campo da entidade (nome_completo)
                                           @RequestParam(required = false) String nome,
                                           @PageableDefault(size = 10, sort = "nome_completo") Pageable pageable) {
        return adotanteService.listar(nome, pageable);

    }

    @GetMapping("/{id}") // GET adotantes
    public AdotanteResponse buscarPorId(@PathVariable Long id) {
        return adotanteService.buscarPorId(id);
    }

    @PostMapping //POST adodantes
    public ResponseEntity<AdotanteResponse> criar(@Valid @RequestBody AdotanteRequest request) {
        AdotanteResponse criado = adotanteService.criar(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(criado.id()).toUri();
        return ResponseEntity.created(location).body(criado);
    }

    @PutMapping("/{id}") //PUT adotantes
    public AdotanteResponse atualizar(
            @PathVariable Long id,
            @Valid @RequestBody AdotanteRequest request) {
        return adotanteService.atualizar(id, request);

    }

}
