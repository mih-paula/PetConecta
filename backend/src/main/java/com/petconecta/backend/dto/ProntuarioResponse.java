package com.petconecta.backend.dto;

import com.petconecta.backend.model.EstadoSaude;
import com.petconecta.backend.model.SituacaoCastrado;

import java.util.ArrayList;
import java.util.List;

public class ProntuarioResponse{

    private Long idProntuario;
    private Long idAnimal;
    private String nomeAnimal;
    private EstadoSaude estadoSaude;
    private SituacaoCastrado situacaoCastrado;
    private List<VacinaResponse> vacinas = new ArrayList<>();

    public ProntuarioResponse() {
    }

    public Long getIdProntuario() {
        return idProntuario;
    }

    public void setIdProntuario(Long idProntuario) {
        this.idProntuario = idProntuario;
    }

    public Long getIdAnimal() {
        return idAnimal;
    }

    public void setIdAnimal(Long idAnimal) {
        this.idAnimal = idAnimal;
    }

    public String getNomeAnimal() {
        return nomeAnimal;
    }

    public void setNomeAnimal(String nomeAnimal) {
        this.nomeAnimal = nomeAnimal;
    }

    public EstadoSaude getEstadoSaude() {
        return estadoSaude;
    }

    public void setEstadoSaude(EstadoSaude estadoSaude) {
        this.estadoSaude = estadoSaude;
    }

    public SituacaoCastrado getSituacaoCastrado() {
        return situacaoCastrado;
    }

    public void setSituacaoCastrado(SituacaoCastrado situacaoCastrado) {
        this.situacaoCastrado = situacaoCastrado;
    }

    public List<VacinaResponse> getVacinas() {
        return vacinas;
    }

    public void setVacinas(List<VacinaResponse> vacinas) {
        this.vacinas = vacinas;
    }
}
