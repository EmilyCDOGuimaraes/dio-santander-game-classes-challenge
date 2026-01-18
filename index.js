
class Hero {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }
    atacar() {
        let ataque;

        if (this.tipo === "mago"){
            ataque = "magia";
        } else if (this.tipo === "guerreiro"){
            ataque = "espada";
        } else if (this.tipo === "monge"){
            ataque = "artes marciais";
        } else if (this.tipo === "ninja"){
            ataque = "shuriken";
        } else {
            ataque = "um ataque desconhecido";
        } // so por seguranca 

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// --- Loop requirement: multiple heroes (objects)
const heroes = [
    new Hero("Gandalf", 1000, "mago"),
    new Hero("Aragorn", 600, "guerreiro"),
    new Hero("Emily", 31, "monge"),
    new Hero("Sissy", 99, "ninja")
]

// --- Loop
for (let i = 0; i < heroes.length; i++) {
    heroes[i].atacar();
}


