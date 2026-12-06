/*
A simpler solution for local persistence involved setting up middleware for Redux
making this file decprecated.  Saving in case needed later.
*/

import { LS } from './F1LS'
const ARTICLES_KEY = 'cached_articles'

/* START
*/

export function getArticles () {
  const cached = LS.get(ARTICLES_KEY)
  return cached && cached.articles ? cached.articles : []
}

export function saveArticles (articles) {
  const payload = {
    timestamp: Date.now(),
    articles
  }
  LS.set(ARTICLES_KEY, payload)
}

/* CRUD OPERATIONS
*/
export function LSdeleteArticle (articleId) {
  const cached = LS.get(ARTICLES_KEY) || { articles: [] }
  const updatedArticles = cached.articles.filter(article => article._id !== articleId)
  const payload = {
    timestamp: Date.now(),
    articles: updatedArticles
  }
  LS.set(ARTICLES_KEY, payload)
}

export function LSaddArticle (newArticle) {
  const cached = LS.get(ARTICLES_KEY) || { articles: [] }
  const payload = {
    timestamp: Date.now(),
    articles: [newArticle, ...cached.articles]
  }
  LS.set(ARTICLES_KEY, payload)
}

export function updateArticle (updatedArticle) {
  const cached = LS.get(ARTICLES_KEY) || { articles: [] }
  const updatedArticles = cached.articles.map(article =>
    article.id === updatedArticle.id ? { ...article, ...updatedArticle } : article
  )
  const payload = {
    timestamp: Date.now(),
    articles: updatedArticles
  }
  LS.set(ARTICLES_KEY, payload)
}
