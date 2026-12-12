package com.petconecta.backend.service;

import com.petconecta.backend.dto.AnimalRequest;
import com.petconecta.backend.dto.AnimalResponse;
import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.AnimalRepository;
import com.petconecta.backend.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
@Transactional(readOnly = true)
public class AnimalService {

    private final AnimalRepository animalRepository;
    final UsuarioRepository usuarioRepository;

    public AnimalService(AnimalRepository animalRepository,
                         UsuarioRepository usuarioRepository) {
        this.animalRepository = animalRepository;
        this.usuarioRepository = usuarioRepository;
    }

    // ---------- Reads ----------

    public Page<AnimalResponse> listar(String tipo, String nome, Pageable pageable) {
        boolean semTipo = (tipo == null || tipo.isBlank());
        boolean semNome = (nome == null || nome.isBlank());

        Page<Animal> page =
                (!semTipo && !semNome)
                        ? animalRepository.findByTipoIgnoreCaseAndNomeContainingIgnoreCaseAndStatusArquivamentoFalse(tipo, nome, pageable)
                        : !semTipo
                        ? animalRepository.findByTipoIgnoreCaseAndStatusArquivamentoFalse(tipo, pageable)
                        : !semNome
                        ? animalRepository.findByNomeContainingIgnoreCaseAndStatusArquivamentoFalse(nome, pageable)
                        : animalRepository.findByStatusArquivamentoFalse(pageable);

        return page.map(AnimalResponse::from);
    }

    public Page<AnimalResponse> listarDisponiveisParaAdocao(Pageable pageable) {
        return animalRepository
                .findByDisponivelAdocaoTrueAndStatusArquivamentoFalse(pageable)
                .map(AnimalResponse::from);
    }

    public AnimalResponse buscarPorId(Long id) {
        return AnimalResponse.from(buscarAtivo(id));
    }

    // ---------- Writes ----------

    @Transactional
    public AnimalResponse criar(AnimalRequest request, Long usuarioId) {
        Animal animal = new Animal();
        copiarDados(request, animal);
        animal.setStatusArquivamento(false);
        animal.setAdicionadoPor(buscarUsuario(usuarioId));
        animal.setUltimaEdicao(Instant.now());
        return AnimalResponse.from(animalRepository.save(animal));
    }

    @Transactional
    public AnimalResponse atualizar(Long id, AnimalRequest request, Long usuarioId) {
        Animal animal = buscarAtivo(id);
        copiarDados(request, animal);
        registrarEdicao(animal, usuarioId);
        return AnimalResponse.from(animal); // no save() needed: the entity is managed
    }



    // ---------- Helpers ----------

    private Animal buscarAtivo(Long id) {
        return animalRepository.findById(id)
                .filter(a -> !a.isStatusArquivamento())
                .orElseThrow(() -> animalNaoEncontrado(id));
    }

    private Usuario buscarUsuario(Long usuarioId) {
        return usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado: " + usuarioId));
    }

    private void registrarEdicao(Animal animal, Long usuarioId) {
        animal.setEditadoPor(buscarUsuario(usuarioId));
        animal.setUltimaEdicao(Instant.now());
    }

    // Copies only the fields the client is allowed to change
    private void copiarDados(AnimalRequest r, Animal a) {
        a.setTipo(r.tipo());
        a.setRacaEspecie(r.racaEspecie());
        a.setNome(r.nome());
        a.setIdade(r.idade());
        a.setPeso(r.peso());
        a.setSexo(r.sexo());
        a.setDisponivelAdocao(r.disponivelAdocao());
        a.setDataChegada(r.dataChegada());
    }

    private EntityNotFoundException animalNaoEncontrado(Long id) {
        return new EntityNotFoundException("Animal não encontrado: " + id);
    }
}