import { Person, Pet } from '../context/FormContext'

interface FormData {
  title: string
  description: string
  dedicatory: string
  personas: number
  dogs: number
  cats: number
  birds: number
  others: number
  person1: Person
  person2: Person
  person3: Person
  dog1: Pet
  dog2: Pet
  cat1: Pet
  cat2: Pet
  bird1: Pet
  bird2: Pet
  otherName: string
  otherDescription: string
}

export default async function SendFinishEmail(formData: FormData, paymentID: string): Promise<unknown> {
  let message = `PaymentID:  ${paymentID}
  Título: ${formData.title}
  Descripción: ${formData.description}
  Dedicatoria: ${formData.dedicatory}`

  if (formData.personas > 0) message += `\nPersona 1:${buildPersonString(formData.person1)}`
  if (formData.personas > 1) message += `\nPersona 2:${buildPersonString(formData.person2)}`
  if (formData.personas > 2) message += `\nPersona 3:${buildPersonString(formData.person3)}`

  if (formData.dogs > 0) message += `\nPerro 1:${buildPetString(formData.dog1, true)}`
  if (formData.dogs > 1) message += `\nPerro 2:${buildPetString(formData.dog2, true)}`

  if (formData.cats > 0) message += `\nGato 1:${buildPetString(formData.cat1)}`
  if (formData.cats > 1) message += `\nGato 2:${buildPetString(formData.cat2)}`

  if (formData.birds > 0) message += `\nPajaro 1:${buildPetString(formData.bird1)}`
  if (formData.birds > 1) message += `\nPajaro 2:${buildPetString(formData.bird2)}`

  if (formData.others > 0) message += `\nOtro :${formData.otherName} - ${formData.otherDescription}`

  const contents = {
    text: '¡Tenemos nuevo cliente!',
    email: 'noreply@kaidsbook.com',
    message,
    access_key: '78d9fa87-4a7f-4009-ad5e-aacb20b447ef',
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(contents),
  })
  return res.json()
}

function buildPersonString(person: Person): string {
  return `
  - Nombre: ${person.name}
  - Edad: ${person.age}
  - Color de cabello: ${person.hair}
  - Largo de cabello: ${person.longHair}
  - Color de ojos: ${person.eyesColor}
  - Género: ${person.gender}
  - Etnia: ${person.etnia}`
}

function buildPetString(pet: Pet, hasSize: boolean = false): string {
  let out = `
  - Nombre: ${pet.name}
  - Raza: ${pet.race}
  - Color: ${pet.color}`
  if (hasSize) out += `\n  - Tamaño: ${pet.size}`

  return out
}
