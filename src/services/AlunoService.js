import alunoRepository from '../repositories/AlunoRepository.js'

class AlunoService {
  validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('O ID deve ser um número inteiro positivo')
    }
  }

  validarDados({ nome, curso }) {
    if (!nome || !nome.trim()) {
      throw new Error('O nome é obrigatório')
    }

    if (!curso || !curso.trim()) {
      throw new Error('O curso é obrigatório')
    }

    if (nome.trim().length < 3) {
      throw new Error('O nome deve possuir pelo menos 3 caracteres')
    }

    if (curso.trim().length < 2) {
      throw new Error('O curso deve possuir pelo menos 2 caracteres')
    }
  }

  async findAll() {
    return alunoRepository.findAll()
  }

  async findById(id) {
    this.validarId(id)

    return alunoRepository.findById(id)
  }

  async create({ nome, curso }) {
    this.validarDados({ nome, curso })

    return alunoRepository.create({
      nome: nome.trim(),
      curso: curso.trim()
    })
  }

  async update(id, { nome, curso }) {
    this.validarId(id)
    this.validarDados({ nome, curso })

    return alunoRepository.update(id, {
      nome: nome.trim(),
      curso: curso.trim()
    })
  }

  async delete(id) {
    this.validarId(id)

    return alunoRepository.delete(id)
  }
}

export default new AlunoService()