import Agenda from "../model/Agenda.js";
import {Op} from "sequelize"

export async function listarAgendas(tituloParaFiltro=null, dataParaFiltro=null, pagina=1) {
    
    let where = {}

    if(tituloParaFiltro){

        where.titulo = {[Op.like]:tituloParaFiltro+"%"}

    }
        
    if(dataParaFiltro){

        where.data = {
            [Op.gt]:dataParaFiltro + "T00:00:00.000Z",
            [Op.lt]:dataParaFiltro + "T24:00:00.000Z"
        }
    }

    const itensPorPagina = 10;
    let retornoComQuantidade = await Agenda.findAndCountAll({
        where:where,
        limit:itensPorPagina,
        offset: (pagina - 1) * itensPorPagina
    })

    let agenda = retornoComQuantidadse.rows
    let totalAgendas = retornoComQuantidade.count
    let totalPaginas = Math.ceil(totalAgendas/itensPorPagina)

    let retorno = {
        paginacao:{
            pagina:pagina,
            totalPaginas:totalPaginas
        },
        resultado:agenda
        
    }
    
    return retorno

}

export async function listarAgendaPorId(id) {
    
    let agenda = await Agenda.findByPk(id);
    
    return agenda;
}

export async function cadastrarAgenda(titulo, descricao, data, duracao) {

    if(!titulo || typeof(titulo) != "string" || titulo.length == 0 || titulo.length > 100) {

        throw new Error ("Titulo é obrigatório e deve conter entre 1 e 100 caracteres")

    }

    if(!Number.isInteger(duracao) || duracao <= 0) {

        throw new Error ("Duração tem que ser um número inteiro positivo")

    }

    let agenda = await Agenda.create({
        titulo:titulo,
        descricao:descricao,
        data:data,
        duracao:duracao
    })
    console.log(agenda) 
    console.log(agenda.toJSON())
    return agenda

}

export async function apagarAgenda(id) {

    let agenda = await Agenda.findByPk(id)

    if(agenda) {
        agenda.destroy()
    } else {
        throw new Error("Elemento não encontrado");
    }

}

export async function alterarAgenda(id, titulo, descricao, data, duracao) {

    let agenda = await Agenda.findByPk(id)

    if(agenda) {
        await agenda.update({
                titulo:titulo, //ou titulo,
                descricao:descricao,
                data:data,
                duracao:duracao
        })

    } else {
        throw new Error("Elemento não encontrado");
    }

}