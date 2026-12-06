// low level interface for localStorage
// used by F1LSArticles.js which is used by Redux middleware

export const LS = {
  get (key) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading from LS.key "${key}":`, error)
      return null
    }
  },

  set (key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error writing to LS.key "${key}":`, error)
    }
  },

  remove (key) {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error(`Error removing LS.key "${key}":`, error)
    }
  }
}
