package com.petconecta.backend.controller;

import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.service.ArquivamentoService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


//mapeamento de rotas para "deletar" (arquivar) e desarquivar um animal
@RestController
@RequestMapping("/animais/{id}/arquivamento")
public class ArquivamentoController {

    private final ArquivamentoService arquivamentoService;

    public ArquivamentoController(ArquivamentoService arquivamentoService){
        this.arquivamentoService = arquivamentoService;
    }

    @PostMapping
    public ResponseEntity<Void> arquivar(@PathVariable Long id, @AuthenticationPrincipal UsuarioDetails usuario){ //arquivamento do animal
        arquivamentoService.arquivar(id, usuario.getId());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> desarquivar(@PathVariable Long id, @AuthenticationPrincipal UsuarioDetails usuario){ //desarquivar animal
        arquivamentoService.desarquivar(id, usuario.getId());
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<String> naoEncontrado(EntityNotFoundException e){ //erro para caso o animal não tenha sido encontrado
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }

}
