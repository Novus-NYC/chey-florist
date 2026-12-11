import type { Business, Collection, PageRecord, Product } from "./types"
import businessJson from "../../data/business.json"
import collectionsJson from "../../data/collections.json"
import pagesJson from "../../data/pages.json"
import productsJson from "../../data/products.json"
import { cheyArrangements } from "./chey-catalog"
import { primaryProductImage } from "./images"

export const business = businessJson as Business
const originalProducts = productsJson as Product[]
export const products = [...cheyArrangements, ...originalProducts]

const originalCollections = collectionsJson as Collection[]

function customCollection(name: string, slug: string, productSlugs: string[]): Collection {
  return { name, slug, productSlugs, description: '', type: 'general', imagePaths: [], sourcePageUrl: '', sourceMarkdownFile: '' }
}

const collectionItems = (slug: string) => originalCollections.find((collection) => collection.slug === slug)?.productSlugs ?? []

export const collections = [
  ...originalCollections.map((collection) => {
    if (collection.slug === 'plants') {
      return { ...collection, productSlugs: originalProducts.filter((product) => product.category === 'plant').map((product) => product.slug) }
    }
    if (collection.slug !== 'birthday' && collection.slug !== 'love-romance') return collection
    return { ...collection, productSlugs: cheyArrangements.filter((product) => product.category === collection.slug).map((product) => product.slug) }
  }),
  customCollection('Well Wishes', 'well-wishes', Array.from(new Set([...collectionItems('get-well'), ...collectionItems('graduation')]))),
  customCollection('Congratulations', 'congratulations', collectionItems('graduation')),
  customCollection('Gifts', 'gifts', collectionItems('fruit-food-baskets')),
  customCollection('Sympathy', 'sympathy', cheyArrangements.filter((product) => product.category === 'sympathy').map((product) => product.slug)),
]
export const pages = pagesJson as PageRecord[]

const productBySlug = new Map(products.map((p) => [p.slug, p]))

export function getProductBySlug(slug: string): Product | undefined {
  return productBySlug.get(slug)
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug)
}

export function getPageBySlug(slug: string): PageRecord | undefined {
  return pages.find((p) => p.slug === slug)
}

export function getProductsForCollection(slug: string): Product[] {
  const collection = getCollectionBySlug(slug)
  if (!collection) return []
  return collection.productSlugs
    .map((s) => productBySlug.get(s))
    .filter((p): p is Product => Boolean(p))
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.fullDescription && p.fullDescription.toLowerCase().includes(q)),
  )
}

export function featuredProducts(limit = 10): Product[] {
  const withImage = products.filter((p) => primaryProductImage(p))
  return withImage.slice(0, limit)
}

export function collectionsByType(type: Collection["type"]): Collection[] {
  return collections.filter((c) => c.type === type)
}
