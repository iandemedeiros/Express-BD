import alunoService from '../services/AlunoService.js'

class AlunoController {
  async index(req, res) {
    try {
      const alunos = await alunoService.findAll()

      return res.status(200).json(alunos)
    } catch (error) {
      return res.status(500).json({
        mensagem: error.message
      })
    }
  }

  async show(req, res) {
    try {
      const id = Number(req.params.id)

      const aluno = await alunoService.findById(id)

      if (!aluno) {
        return res.status(404).json({
          mensagem: 'Aluno não encontrado'
        })
      }

      return res.status(200).json(aluno)
    } catch (error) {
      return res.status(400).json({
        mensagem: error.message
      })
    }
  }

  async store(req, res) {
    try {
      const { nome, curso } = req.body

      const aluno = await alunoService.create({
        nome,
        curso
      })

      return res
        .location(`/alunos/${aluno.id}`)
        .status(201)
        .json(aluno)
    } catch (error) {
      return res.status(400).json({
        mensagem: error.message
      })
    }
  }

  async update(req, res) {
    try {
      const id = Number(req.params.id)

      const { nome, curso } = req.body

      const aluno = await alunoService.update(id, {
        nome,
        curso
      })

      if (!aluno) {
        return res.status(404).json({
          mensagem: 'Aluno não encontrado'
        })
      }

      return res.status(200).json(aluno)
    } catch (error) {
      return res.status(400).json({
        mensagem: error.message
      })
    }
  }

  async delete(req, res) {
    try {
      const id = Number(req.params.id)

      const removido = await alunoService.delete(id)

      if (!removido) {
        return res.status(404).json({
          mensagem: 'Aluno não encontrado'
        })
      }

      return res.status(204).send()
    } catch (error) {
      return res.status(400).json({
        mensagem: error.message
      })
    }
  }
}

export default new AlunoController()