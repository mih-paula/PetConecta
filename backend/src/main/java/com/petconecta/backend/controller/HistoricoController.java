package com.petconecta.backend.controller;

import org.springframework.ui.Model;
import com.petconecta.backend.dto.HistoricoRequest;
import com.petconecta.backend.dto.HistoricoResponse;
import com.petconecta.backend.model.TipoHistorico;
import com.petconecta.backend.service.HistoricoService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Controller
@RequestMapping("/historicos")
public class HistoricoController {
    private final HistoricoService historicoService;

    public HistoricoController(HistoricoService historicoService) {
        this.historicoService = historicoService;
    }

    //
    @GetMapping("/animal/{idAnimal}")
    public String listar(@PathVariable Long idAnimal, Model model) {
        model.addAttribute("historicos", historicoService.listarPorAnimal(idAnimal));
        model.addAttribute("idAnimal", idAnimal);
        model.addAttribute("tipos", TipoHistorico.values());
        return "historico_animal";

    }
    @GetMapping("/animal/{idAnimal}/novo")
    public String exibirFormularioCadastro(@PathVariable Long idAnimal, Model model) {
        HistoricoRequest dto = new HistoricoRequest();
        dto.setIdAnimal(idAnimal);
        dto.setData(LocalDate.now());
        model.addAttribute("historico", dto);
        model.addAttribute("idAnimal", idAnimal);
        model.addAttribute("tipos", TipoHistorico.values());
        return "historico_formulario";
    }

    @PostMapping("/animal/{idAnimal}")
    public String cadastrar(@PathVariable Long idAnimal,
                            @Valid @ModelAttribute("historico") HistoricoRequest dto,
                            BindingResult resultado,
                            Model model) {
        dto.setIdAnimal(idAnimal);
        if (resultado.hasErrors()) {
            model.addAttribute("idAnimal", idAnimal);
            model.addAttribute("tipos", TipoHistorico.values());
            return "historico_formulario";
        }
        try {
            historicoService.registrar(dto);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            model.addAttribute("idAnimal", idAnimal);
            model.addAttribute("tipos", TipoHistorico.values());
            return "historico_formulario";
        }
        return "redirect:/historicos/animal/" + idAnimal;
    }

    @GetMapping("/{id}/editar")
    public String exibirFormularioEdicao(@PathVariable Long id, Model model) {
        HistoricoResponse historico = historicoService.buscarPorId(id);
        HistoricoRequest dto = new HistoricoRequest();
        dto.setTipo(historico.getTipo());
        dto.setDescricao(historico.getDescricao());
        dto.setData(historico.getData());
        dto.setIdAnimal(historico.getIdAnimal());
        dto.setIdProntuario(historico.getIdProntuario());
        dto.setIdResponsavel(historico.getIdResponsavel());

        model.addAttribute("historico", dto);
        model.addAttribute("idHistorico", id);
        model.addAttribute("idAnimal", historico.getIdAnimal());
        model.addAttribute("tipos", TipoHistorico.values());
        return "historico_formulario";
    }

    @PostMapping("/{id}")
    public String atualizar(@PathVariable Long id,
                            @Valid @ModelAttribute("historico") HistoricoRequest dto,
                            BindingResult resultado,
                            Model model) {
        if (resultado.hasErrors()) {
            model.addAttribute("idHistorico", id);
            model.addAttribute("idAnimal", dto.getIdAnimal());
            model.addAttribute("tipos", TipoHistorico.values());
            return "historico_formulario";
        }
        try {
            historicoService.atualizar(id, dto);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            model.addAttribute("idHistorico", id);
            model.addAttribute("idAnimal", dto.getIdAnimal());
            model.addAttribute("tipos", TipoHistorico.values());
            return "historico_formulario";
        }
        return "redirect:/historicos/animal/" + dto.getIdAnimal();
    }

    @PostMapping("/{id}/excluir")
    public String excluir(@PathVariable Long id, @RequestParam Long idAnimal) {
        historicoService.excluir(id);
        return "redirect:/historicos/animal/" + idAnimal;
    }
}