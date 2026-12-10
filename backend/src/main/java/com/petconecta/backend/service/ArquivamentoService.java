package com.petconecta.backend.service;
import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.AnimalRepository;
import com.petconecta.backend.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;

@Service
public class ArquivamentoService {

    private final UsuarioRepository usuarioRepository;
    private final AnimalRepository animalRepository;

    public ArquivamentoService(UsuarioRepository usuarioRepository,
                               AnimalRepository animalRepository) {
        this.usuarioRepository = usuarioRepository;
        this.animalRepository = animalRepository;
    }

    @Transactional
    public void arquivar(Long id, Long usuarioId) {
        Animal animal = animalRepository.findById(id)
                .filter(a -> !a.isStatusArquivamento())
                .orElseThrow(() -> animalNaoEncontrado(id));
        animal.setStatusArquivamento(true);
        registrarEdicao(animal, usuarioId);
    }

    @Transactional
    public void desarquivar(Long id, Long usuarioId) {
        Animal animal = animalRepository.findById(id)
                .orElseThrow(() -> animalNaoEncontrado(id));
        animal.setStatusArquivamento(false);
        registrarEdicao(animal, usuarioId);
    }

    private void registrarEdicao(Animal animal, Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado: " + usuarioId));
        animal.setEditadoPor(usuario);
        animal.setUltimaEdicao(Instant.now());
    }

    private EntityNotFoundException animalNaoEncontrado(Long id) {
        return new EntityNotFoundException("Animal não encontrado: " + id);
    }
}