package com.petconecta.backend.service;

import com.petconecta.backend.model.Endereco;
import com.petconecta.backend.model.Ong;
import com.petconecta.backend.repository.EnderecoRepository;
import com.petconecta.backend.repository.OngRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;



@Service
public class OngService {

    private final OngRepository ongRepository;
    private final EnderecoRepository enderecoRepository;

    public OngService(OngRepository ongRepository, EnderecoRepository enderecoRepository) {
        this.ongRepository = ongRepository;
        this.enderecoRepository = enderecoRepository;
    }



    // relacionamento: ong 1 localiza-se 1 endereco (obrigatório)
    @Transactional
    public Ong cadastrar(Ong ong) {
        if (ong == null) {
            throw new IllegalArgumentException("ONG inválida para cadastro.");
        }
        if (ong.getEndereco() == null) {
            throw new IllegalArgumentException("Endereço é obrigatório para cadastrar a ONG.");
        }
        if (ong.getCnpj() != null && ongRepository.existsByCnpj(ong.getCnpj())) {
            throw new IllegalArgumentException("Já existe uma ONG com este CNPJ.");
        }
        Endereco enderecoSalvo = enderecoRepository.save(ong.getEndereco());
        ong.setEndereco(enderecoSalvo);
        return ongRepository.save(ong);
    }


    @Transactional(readOnly = true)
    public Ong buscarPorId(Long idOng) {
        return ongRepository.findById(idOng)
                .orElseThrow(() -> new IllegalArgumentException("ONG não encontrada: " + idOng));
    }


    @Transactional
    public Ong atualizar(Long idOng, Ong dados) {
        Ong persistida = buscarPorId(idOng);
        persistida.setNome(dados.getNome());
        persistida.setEmail(dados.getEmail());
        persistida.setTelefone(dados.getTelefone());

        if (dados.getCnpj() != null && !dados.getCnpj().equals(persistida.getCnpj())) {
            if (ongRepository.existsByCnpj(dados.getCnpj())) {
                throw new IllegalArgumentException("Já existe uma ONG com este CNPJ.");
            }
            persistida.setCnpj(dados.getCnpj());
        }

        if (dados.getEndereco() != null) {
            Endereco endereco = persistida.getEndereco();
            Endereco novos = dados.getEndereco();
            endereco.setUf(novos.getUf());
            endereco.setCidade(novos.getCidade());
            endereco.setBairro(novos.getBairro());
            endereco.setRua(novos.getRua());
            endereco.setNum_casa(novos.getNum_casa());
        }

        return ongRepository.save(persistida);
    }

}