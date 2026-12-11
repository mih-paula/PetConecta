package com.petconecta.backend.controller;

import ch.qos.logback.core.model.Model;
import com.petconecta.backend.dto.ProntuarioRequest;
import com.petconecta.backend.dto.ProntuarioResponse;
import com.petconecta.backend.dto.VacinaRequest;
import com.petconecta.backend.model.EstadoSaude;
import com.petconecta.backend.model.SituacaoCastrado;
import com.petconecta.backend.service.ProntuarioService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;


@Controller
@RequestMapping("/prontuarios")
public class ProntuarioController {

    private final ProntuarioService prontuarioService;

    public ProntuarioController(ProntuarioService prontuarioService) {
        this.prontuarioService = prontuarioService;
    }

    @GetMapping("/animal/{idAnimal}")
    public String exibirDetalhe(@PathVariable Long idAnimal, Model model) {
        ProntuarioResponse atual = prontuarioService.buscarPorAnimal(idAnimal).orElse(null);
        preencherModeloDetalhe(idAnimal, atual, model);

        ProntuarioRequest formulario = new ProntuarioRequest();
        if (atual != null) {
            formulario.setEstadoSaude(atual.getEstadoSaude());
            formulario.setSituacaoCastrado(atual.getSituacaoCastrado());
        }
        model.addAttribute("dadosProntuario", formulario);
        return "detalhe_animal";
    }

    //+registrar(idAnimal, dados): String
    @PostMapping("/animal/{idAnimal}")
    public String registrar(@PathVariable Long idAnimal,
                            @Valid @ModelAttribute("dadosProntuario") ProntuarioRequest dados,
                            BindingResult resultado,
                            Model model) {
        if (resultado.hasErrors()) {
            preencherModeloDetalhe(idAnimal, model);
            return "detalhe_animal";
        }
        try {
            prontuarioService.registrar(idAnimal, dados);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            preencherModeloDetalhe(idAnimal, model);
            return "detalhe_animal";
        }
        return "redirect:/prontuarios/animal/" + idAnimal;
    }

    @PostMapping("/{idProntuario}/vacinas")
    public String adicionarVacina(@PathVariable Long idProntuario,
                                  @Valid @ModelAttribute("novaVacina") VacinaRequest vacina,
                                  BindingResult resultado,
                                  Model model) {
        Long idAnimal = prontuarioService.buscarPorId(idProntuario).getIdAnimal();

        if (resultado.hasErrors()) {
            preencherModeloDetalhe(idAnimal, model);
            return "detalhe_animal";
        }
        try {
            prontuarioService.adicionarVacina(idProntuario, vacina);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            preencherModeloDetalhe(idAnimal, model);
            return "detalhe_animal";
        }
        return "redirect:/prontuarios/animal/" + idAnimal;
    }

    @PostMapping("/{idProntuario}/vacinas/{idVacina}/excluir")
    public String removerVacina(@PathVariable Long idProntuario,
                                @PathVariable Long idVacina) {
        Long idAnimal = prontuarioService.buscarPorId(idProntuario).getIdAnimal();
        prontuarioService.removerVacina(idVacina);
        return "redirect:/prontuarios/animal/" + idAnimal;
    }



    private void preencherModeloDetalhe(Long idAnimal, Model model) {
        preencherModeloDetalhe(idAnimal, prontuarioService.buscarPorAnimal(idAnimal).orElse(null), model);
    }

    private void preencherModeloDetalhe(Long idAnimal, ProntuarioResponse prontuario, Model model) {
        model.addAttribute("prontuario", prontuario);
        model.addAttribute("idAnimal", idAnimal);
        model.addAttribute("estadosSaude", EstadoSaude.values());
        model.addAttribute("situacoesCastrado", SituacaoCastrado.values());
        if (!model.containsAttribute("novaVacina")) {
            model.addAttribute("novaVacina", new VacinaRequest());
        }
    }
}
