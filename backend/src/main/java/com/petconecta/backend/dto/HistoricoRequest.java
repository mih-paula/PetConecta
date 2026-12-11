package com.petconecta.backend.dto;

import com.petconecta.backend.model.TipoHistorico;
import com.petconecta.backend.model.Usuario;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class HistoricoRequest {

    @NotNull(message = "O tipo do histórico é obrigatório")
    private TipoHistorico tipo;

    @Size(max = 5000, message = "A descrição deve ter no máximo 5000 caracteres")
    private String descricao;

    @NotNull(message = "A data é obrigatória")
    private LocalDate data;

    // Filled by the controller from the URL. Not validated, not sent by the client.
    private Long idAnimal;


    public HistoricoRequest() {}

    public TipoHistorico getTipo() { return tipo; }
    public void setTipo(TipoHistorico tipo) { this.tipo = tipo; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public LocalDate getData() { return data; }
    public void setData(LocalDate data) { this.data = data; }

    public Long getIdAnimal() { return idAnimal; }
    public void setIdAnimal(Long idAnimal) { this.idAnimal = idAnimal; }
}