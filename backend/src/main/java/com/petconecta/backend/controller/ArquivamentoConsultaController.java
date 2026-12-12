package com.petconecta.backend.controller;

import com.petconecta.backend.dto.ArquivamentoResumoResponse;
import com.petconecta.backend.service.ArquivamentoService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@RestController // Listar os animais arquivados (adoção e óbito). Só COORDENADOR.
@RequestMapping("/arquivamentos")
@PreAuthorize("hasRole('COORDENADOR')")
public class ArquivamentoConsultaController {

    private final ArquivamentoService arquivamentoService;

    public ArquivamentoConsultaController(ArquivamentoService arquivamentoService) {
        this.arquivamentoService = arquivamentoService;
    }

    
    @GetMapping
    public Page<ArquivamentoResumoResponse> listar(
            @RequestParam(required = false) String tipo,
            @PageableDefault(size = 10, sort = "dataArquivamento", direction = Sort.Direction.DESC)
            Pageable pageable) {
        return arquivamentoService.listar(tipo, pageable);
    }
}
