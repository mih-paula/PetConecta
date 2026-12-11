package com.petconecta.backend.controller;

import com.petconecta.backend.dto.HistoricoRequest;
import com.petconecta.backend.dto.HistoricoResponse;
import com.petconecta.backend.model.TipoHistorico;
import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.service.HistoricoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/historicos")
public class HistoricoController {

    private final HistoricoService historicoService;

    public HistoricoController(HistoricoService historicoService) {
        this.historicoService = historicoService;
    }

    // GET /api/historicos/tipos  -> ["VACINA", "CONSULTA", ...]
    @GetMapping("/tipos")
    public TipoHistorico[] tipos() {
        return TipoHistorico.values();
    }

    // GET /api/historicos/animal/5
    @GetMapping("/animal/{idAnimal}")
    public List<HistoricoResponse> listar(@PathVariable Long idAnimal) {
        return historicoService.listarPorAnimal(idAnimal);
    }

    // GET /api/historicos/12  (the front-end uses it to prefill the edit form)
    @GetMapping("/{id}")
    public HistoricoResponse buscarPorId(@PathVariable Long id) {
        return historicoService.buscarPorId(id);
    }

    // POST /api/historicos/animal/5
    @PostMapping("/animal/{idAnimal}")
    public ResponseEntity<HistoricoResponse> cadastrar(
            @PathVariable Long idAnimal,
            @Valid @RequestBody HistoricoRequest dto,
            @AuthenticationPrincipal UsuarioDetails usuario) {
        dto.setIdAnimal(idAnimal);                 // the URL wins over the body
        dto.setIdResponsavel(usuario.getId());     // the logged-in user, not a client-sent value
        HistoricoResponse criado = historicoService.registrar(dto);

        URI location = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/api/historicos/{id}").buildAndExpand(criado.getIdHistorico()).toUri();
        return ResponseEntity.created(location).body(criado);
    }

    // PUT /api/historicos/12
    @PutMapping("/{id}")
    public HistoricoResponse atualizar(@PathVariable Long id,
                                       @Valid @RequestBody HistoricoRequest dto) {
        historicoService.atualizar(id, dto);
        return historicoService.buscarPorId(id);
    }

    // DELETE /api/historicos/12
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        historicoService.excluir(id);
    }
}