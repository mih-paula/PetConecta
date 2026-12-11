package com.petconecta.backend.dto;

import com.petconecta.backend.model.Adotante;
import com.petconecta.backend.model.Endereco;

public record AdotanteResponse (
        Long id,
        String nomeCompleto,
        String telefone,
        String uf,
        String cidade,
        String bairro,
        String rua,
        int numeroCasa

) {
    public static AdotanteResponse from(Adotante a) {
        Endereco e = a.getIdEndereco();
        return new AdotanteResponse(
                a.getId_adotante(),
                a.getNome_completo(),
                a.getTelefone(),
                e.getUf(),
                e.getCidade(),
                e.getBairro(),
                e.getRua(),
                e.getNum_casa()
        );
    }
}
