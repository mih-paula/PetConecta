package com.petconecta.backend.controller;

import com.petconecta.backend.model.Endereco;
import com.petconecta.backend.model.Ong;
import com.petconecta.backend.service.OngService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/ongs") //definição da classe e rota da api
public class OngController {

    private final OngService ongService;

    public OngController(OngService ongService) {
        this.ongService = ongService;
    }


    //lê e busca dados
    @GetMapping
    public String listar(Model model) {
        model.addAttribute("ongs", ongService.listarTodas());
        return "ong/lista";
    }

    @GetMapping("/novo")
    public String exibirFormularioCadastro(Model model) {
        Ong ong = new Ong();
        ong.setEndereco(new Endereco());
        model.addAttribute("ong", ong);
        return "ong/formulario";
    }

    //recebe e salva novos dados enviados para a aplicação
    @PostMapping
    public String cadastrar(@Valid @ModelAttribute("ong") Ong ong,
                            BindingResult resultado,
                            Model model) {
        if (resultado.hasErrors()) {
            return "ong/formulario";
        }
        try {
            ongService.cadastrar(ong);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            return "ong/formulario";
        }
        return "redirect:/ongs";
    }


    @GetMapping("/{id}/editar")
    public String exibirFormularioEdicao(@PathVariable Long id, Model model) {
        model.addAttribute("ong", ongService.buscarPorId(id));
        return "ong/formulario";
    }

    @PostMapping("/{id}")
    public String atualizar(@PathVariable Long id,
                            @Valid @ModelAttribute("ong") Ong ong,
                            BindingResult resultado,
                            Model model) {
        if (resultado.hasErrors()) {
            return "ong/formulario";
        }
        try {
            ongService.atualizar(id, ong);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            return "ong/formulario";
        }
        return "redirect:/ongs";
    }

    @PostMapping("/{id}/excluir")
    public String excluir(@PathVariable Long id, Model model) {
        try {
            ongService.excluir(id);
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
            return listar(model);
        }
        return "redirect:/ongs";
    }
}