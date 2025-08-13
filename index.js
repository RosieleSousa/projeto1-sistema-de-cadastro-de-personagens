const Personagem = require('./class/Personagem')

const personagem1 = new Personagem('Gojo', 'feitiçeiro', 3000)
const personagem2 = new Personagem('Sukuna', 'maldição', 1000)
const personagem3 = new Personagem('Geto', 'feitiçeiro', 2000)

personagem1.mostrarInfo()
personagem1.atacar()

personagem2.mostrarInfo()
personagem2.atacar()

personagem3.mostrarInfo()
personagem3.atacar()