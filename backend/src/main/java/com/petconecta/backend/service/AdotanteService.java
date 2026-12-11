package com.petconecta.backend.service;

import com.petconecta.backend.dto.AdotanteRequest;
import com.petconecta.backend.dto.AdotanteResponse;
import com.petconecta.backend.model.Adotante;
import com.petconecta.backend.model.Endereco;
import com.petconecta.backend.repository.AdotanteRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true) // só lê
public class AdotanteService {

    private final AdotanteRepository adotanteRepository;

    public AdotanteService(AdotanteRepository adotanteRepository){
        this.adotanteRepository = adotanteRepository;
    }

    //reads

    public Page<AdotanteResponse> listar(String nome, Pageable pageable){
        String filtro = (nome == null) ?"": nome.trim();
        return adotanteRepository.buscarPorNome(filtro, pageable).map(AdotanteResponse :: from);
    }

    public AdotanteResponse buscarPorId(Long id){
        return AdotanteResponse.from(buscar(id));

    }

    //writes

    @Transactional
    public AdotanteResponse criar(AdotanteRequest request){
        Adotante adotante = new Adotante();
        adotante.setEndereco(new Endereco());
        copiarDados(request, adotante);
        return AdotanteResponse.from(adotanteRepository.save(adotante));
    }

    @Transactional
    public AdotanteResponse atualizar(Long id, AdotanteRequest request){
        Adotante adotante= buscar(id);
        copiarDados(request, adotante);
        return AdotanteResponse.from(adotante);
    }

    //helpers

    private Adotante buscar(Long id){
        return adotanteRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Adotante não encontrado: " + id));
    }

    // null or blank -> null, otherwise trimmed
    private String limpar(String valor) {
        return (valor == null || valor.isBlank()) ? null : valor.trim();
    }

    private void copiarDados(AdotanteRequest request, Adotante adotante) {
        adotante.setNome_completo(request.nomeCompleto().trim());
        adotante.setTelefone(request.telefone().trim());

        Endereco endereco = adotante.getEndereco();
        if (endereco != null) {
            String uf = limpar(request.uf());
            endereco.setUf(uf == null ? null : uf.toUpperCase());
            endereco.setCidade(limpar(request.cidade()));
            endereco.setBairro(limpar(request.bairro()));
            endereco.setRua(limpar(request.rua()));
            endereco.setNumCasa(request.numCasa());
        }
    }
}


