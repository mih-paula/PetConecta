package com.petconecta.backend.controller;

import com.petconecta.backend.dto.ProntuarioRequest;
import com.petconecta.backend.dto.ProntuarioResponse;
import com.petconecta.backend.dto.VacinaRequest;
import com.petconecta.backend.dto.VacinaResponse;
import com.petconecta.backend.model.EstadoSaude;
import com.petconecta.backend.model.SituacaoCastrado;
import com.petconecta.backend.service.ProntuarioService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/prontuarios")
public class ProntuarioController {

    private final ProntuarioService prontuarioService;

    public ProntuarioController(ProntuarioService prontuarioService) {
        this.prontuarioService = prontuarioService;
    }

    @GetMapping("/opcoes")
    public Map<String, Object> opcoes() {
        return Map.of("estadosSaude", EstadoSaude.values(),
                "situacoesCastrado", SituacaoCastrado.values());
    }

    @GetMapping("/animal/{idAnimal}")
    public ProntuarioResponse buscarPorAnimal(@PathVariable Long idAnimal) {
        return prontuarioService.buscarPorAnimal(idAnimal)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Prontuário não encontrado para o animal: " + idAnimal));
    }

    @PostMapping("animal/{idAnimal}")
    public ProntuarioResponse registrar(@PathVariable Long idAnimal,
                                        @Valid @RequestBody ProntuarioRequest dados) {
        return prontuarioService.registrar(idAnimal, dados);
    }

    @PostMapping("/{idProntuario}/vacinas")
    @ResponseStatus(HttpStatus.CREATED)
    public VacinaResponse adicionarVacina(@PathVariable Long idProntuario,
                                          @Valid @RequestBody VacinaRequest vacina) {
        return prontuarioService.adicionarVacina(idProntuario, vacina);
    }

    @GetMapping("/{idProntuario}/vacinas")
    public List<VacinaResponse> listarVacinas(@PathVariable Long idProntuario) {
        return prontuarioService.listarVacinas(idProntuario);
    }

    @DeleteMapping("/{idProntuario}/vacinas/{idVacina}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removerVacina(@PathVariable Long idProntuario,
                              @PathVariable Long idVacina) {
        prontuarioService.removerVacina(idVacina);
    }
}