package com.petconecta.backend.controller;

import com.petconecta.backend.dto.ArquivamentoDetalheResponse;
import com.petconecta.backend.dto.ArquivarAdocaoRequest;
import com.petconecta.backend.dto.ArquivarObitoRequest;
import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.service.ArquivamentoService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


//mapeamento de rotas para "deletar" (arquivar) e desarquivar um animal
@RestController
@RequestMapping("/animais/{id}/arquivamento")
@PreAuthorize("hasRole('COORDENADOR')")
public class ArquivamentoController {

    private final ArquivamentoService arquivamentoService;

    public ArquivamentoController(ArquivamentoService arquivamentoService) {
        this.arquivamentoService = arquivamentoService;
    }

    @GetMapping
    public ArquivamentoDetalheResponse detalhar(@PathVariable Long id){
        return arquivamentoService.detalhar(id);
    }

    @PostMapping("/adocao")
    public ResponseEntity<Void> arquivarPorAdocao(@PathVariable Long id,
                                                  @Valid @RequestBody ArquivarAdocaoRequest request,
                                                  @AuthenticationPrincipal UsuarioDetails usuario) {
        arquivamentoService.arquivarPorAdocao(id, request, usuario.getId());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/obito")
    public ResponseEntity<Void> arquivarPorObito(@PathVariable Long id,
                                                 @Valid @RequestBody ArquivarObitoRequest request,
                                                 @AuthenticationPrincipal UsuarioDetails usuario) {
        arquivamentoService.arquivarPorObito(id, request, usuario.getId());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> desarquivar(@PathVariable Long id,
                                            @AuthenticationPrincipal UsuarioDetails usuario) {
        arquivamentoService.desarquivar(id, usuario.getId());
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<String> naoEncontrado(EntityNotFoundException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
}