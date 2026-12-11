package com.petconecta.backend.dto;

import com.petconecta.backend.model.TipoHistorico;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

public class HistoricoRequest {

    @NotNull(message = "O tipo do histórico é obrigatório")
    private TipoHistorico tipo;

    @Size(max = 5000, message = "A descrição deve ter no máximo 5000 caracteres")
    private String descricao;

    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate data;

    @NotNull(message = "O animal é obrigatório")
    private Long idAnimal;

    private Long idProntuario;

    private Long idResponsavel;

    public HistoricoRequest() {
    }

    public TipoHistorico getTipo() {
        return tipo;
    }

    public void setTipo(TipoHistorico tipo) {
        this.tipo = tipo;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public LocalDate getData() {
        return data;
    }

    public void setData(LocalDate data) {
        this.data = data;
    }

    public Long getIdAnimal() {
        return idAnimal;
    }

    public void setIdAnimal(Long idAnimal) {
        this.idAnimal = idAnimal;
    }

    public Long getIdProntuario() {
        return idProntuario;
    }

    public void setIdProntuario(Long idProntuario) {
        this.idProntuario = idProntuario;
    }

    public Long getIdResponsavel() {
        return idResponsavel;
    }

    public void setIdResponsavel(Long idResponsavel) {
        this.idResponsavel = idResponsavel;
    }
}
