package com.petconecta.backend.dto;

import com.petconecta.backend.model.EstadoSaude;
import com.petconecta.backend.model.SituacaoCastrado;
import jakarta.validation.constraints.NotNull;

public class ProntuarioRequest{

    @NotNull(message = "O estado de saúde é obrigatório")
    private EstadoSaude estadoSaude;

    @NotNull(message = "A situação de castração é obrigatória")
    private SituacaoCastrado situacaoCastrado;

    public ProntuarioRequest() {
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
}