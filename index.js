class Personagem{
    constructor(nome, idade, tipoPersonagem ) {
    this.nome = nome
    this.idade = idade
    this.tipoPersonagem = tipoPersonagem
    this.ataque = " "
    } //classe de atribuição dos objetos usados

    atacar() {
        if (this.tipoPersonagem === "Mago") {
            this.ataque = "usou magia"

       }   else if (this.tipoPersonagem === "Guerreiro") {
            this.ataque = "espada"

       }   else if (this.tipoPersonagem === "Monge") {
            this.ataque = "artes marciais"

       }   else if (this.tipoPersonagem === "Ninja") 
            this.ataque = "shuriken"

    } // método para função atacar
}

let personagem1 = new Personagem ("Zelda", 22, "Monge")
personagem1.atacar() //puxar objeto de dentro da classe

console.log(`O ${personagem1.tipoPersonagem} atacou usando ${personagem1.ataque}`) //Mensagem de saída


