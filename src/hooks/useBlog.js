import { useEffect, useState } from 'react'
import { getBlogPost, getBlogPosts } from '../services/blog.service'

// shared by the blog list and the home page, so the list is requested once per visit
let cachedList = null

export function useBlogPosts() {
  const [data, setData] = useState(cachedList)
  const [state, setState] = useState(cachedList ? 'ready' : 'loading')

  useEffect(() => {
    if (cachedList) return
    const controller = new AbortController()
    getBlogPosts(controller.signal)
      .then((result) => {
        cachedList = result
        setData(result)
        setState('ready')
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setState('error')
      })
    return () => controller.abort()
  }, [])

  return { posts: data?.posts ?? [], categories: data?.categories ?? [], state }
}

export function useBlogPost(slug) {
  const [post, setPost] = useState(null)
  const [state, setState] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    setState('loading')
    getBlogPost(slug, controller.signal)
      .then((result) => {
        setPost(result)
        setState('ready')
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState(error.notFound ? 'missing' : 'error')
      })
    return () => controller.abort()
  }, [slug])

  return { post, state }
}
