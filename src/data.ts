import sourcesJson from './data/sources.json'
import pathsJson from './data/paths.json'
import datesJson from './data/dates.json'
import factsJson from './data/facts.json'
import scholarshipsJson from './data/scholarships.json'
import universitiesJson from './data/universities.json'
import occupationsJson from './data/occupations.json'
import faqJson from './data/faq.json'
import glossaryJson from './data/glossary.json'
import documentsJson from './data/documents.json'

export const sources = sourcesJson
export const paths = pathsJson
export const dates = datesJson
export const facts = factsJson
export const scholarships = scholarshipsJson
export const universities = universitiesJson
export const occupations = occupationsJson
export const faq = faqJson
export const glossary = glossaryJson
export const documents = documentsJson

export type Path = (typeof paths)[number]
export const source = (id: string) => sources.find((s) => s.id === id)!
export const path = (id: string) => paths.find((p) => p.id === id)!
