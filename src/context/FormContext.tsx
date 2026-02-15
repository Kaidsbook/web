/* eslint-disable import/prefer-default-export */
import { createContext, useContext } from 'react'

export interface Person {
  name: string
  age: number
  hair: string
  longHair: string
  eyesColor: string
  gender: string
  etnia: string
}

export interface Pet {
  name: string
  race: string
  color: string
  size: string
}

export interface FormContextProps {
  title: string
  setTitle: React.Dispatch<React.SetStateAction<string>>
  description: string
  setDescription: React.Dispatch<React.SetStateAction<string>>
  personas: number
  setPersonas: React.Dispatch<React.SetStateAction<number>>
  person1: Person
  setPerson1: React.Dispatch<React.SetStateAction<Person>>
  person2: Person
  setPerson2: React.Dispatch<React.SetStateAction<Person>>
  person3: Person
  setPerson3: React.Dispatch<React.SetStateAction<Person>>
  dogs: number
  setDogs: React.Dispatch<React.SetStateAction<number>>
  dog1: Pet
  setDog1: React.Dispatch<React.SetStateAction<Pet>>
  dog2: Pet
  setDog2: React.Dispatch<React.SetStateAction<Pet>>
  cats: number
  setCats: React.Dispatch<React.SetStateAction<number>>
  cat1: Pet
  setCat1: React.Dispatch<React.SetStateAction<Pet>>
  cat2: Pet
  setCat2: React.Dispatch<React.SetStateAction<Pet>>
  birds: number
  setBirds: React.Dispatch<React.SetStateAction<number>>
  bird1: Pet
  setBird1: React.Dispatch<React.SetStateAction<Pet>>
  bird2: Pet
  setBird2: React.Dispatch<React.SetStateAction<Pet>>
  others: number
  setOthers: React.Dispatch<React.SetStateAction<number>>
  otherName: string
  setOtherName: React.Dispatch<React.SetStateAction<string>>
  otherDescription: string
  setOtherDescription: React.Dispatch<React.SetStateAction<string>>
  dedicatory: string
  setDedicatory: React.Dispatch<React.SetStateAction<string>>
}

export const FormContext = createContext<FormContextProps | undefined>(undefined)

export function useFormContext(): FormContextProps {
  const context = useContext(FormContext)
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormContextProvider')
  }
  return context
}
