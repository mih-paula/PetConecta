package com.petconecta.backend.dto;

import com.petconecta.backend.model.Historico;
import com.petconecta.backend.model.TipoHistorico;

import java.time.LocalDate;

public class HistoricoResponse {

    private Long idHistorico;
    private TipoHistorico tipo;
    private String descricao;
    private LocalDate data;
    private Long idAnimal;
    private String nomeAnimal;
    private Long adicionadoPorId;
    private String adicionadoPorNome;

    public HistoricoResponse() {}

    public static HistoricoResponse from(Historico h) {
        HistoricoResponse r = new HistoricoResponse();
        r.idHistorico = h.getIdHistorico();
        r.tipo = h.getTipo();
        r.descricao = h.getDescricao();
        r.data = h.getData();
        r.idAnimal = h.getAnimal().getId();
        r.nomeAnimal = h.getAnimal().getNome();
        r.adicionadoPorId = h.getAdicionadoPor().getId();
        r.adicionadoPorNome = h.getAdicionadoPor().getNome();
        return r;
    }

    public Long getIdHistorico() { return idHistorico; }
    public void setIdHistorico(Long idHistorico) { this.idHistorico = idHistorico; }

    public TipoHistorico getTipo() { return tipo; }
    public void setTipo(TipoHistorico tipo) { this.tipo = tipo; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public LocalDate getData() { return data; }
    public void setData(LocalDate data) { this.data = data; }

    public Long getIdAnimal() { return idAnimal; }
    public void setIdAnimal(Long idAnimal) { this.idAnimal = idAnimal; }

    public String getNomeAnimal() { return nomeAnimal; }
    public void setNomeAnimal(String nomeAnimal) { this.nomeAnimal = nomeAnimal; }

    public Long getAdicionadoPorId() { return adicionadoPorId; }
    public void setAdicionadoPorId(Long adicionadoPorId) { this.adicionadoPorId = adicionadoPorId; }

    public String getAdicionadoPorNome() { return adicionadoPorNome; }
    public void setAdicionadoPorNome(String adicionadoPorNome) { this.adicionadoPorNome = adicionadoPorNome; }
}