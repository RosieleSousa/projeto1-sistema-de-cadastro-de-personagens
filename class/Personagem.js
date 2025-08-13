class Personagem {
    #vida
    constructor(nome, classe, pontosDeVida) {
        this.nome = nome
        this.classe = classe
        this.#vida = pontosDeVida
    }
    
    atacar() {
        console.log(`O personagem ${this.nome}, da classe ${this.classe} atacou!!
        `)
    }
    mostrarInfo() {
        console.log(`
            Nome: ${this.nome}
            Classe: ${this.classe}
            Pontos de vida: ${this.#vida}
        `)
    }

} module.exports = Personagem