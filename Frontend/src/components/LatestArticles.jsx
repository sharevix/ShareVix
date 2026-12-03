import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import { blogAPI } from '../services/api'

const isBlog = (post) =>
    !post.tags ||
    post.tags.length === 0 ||
    (Array.isArray(post.tags) && post.tags.some(t => t.toLowerCase() === 'blogs')) ||
    (typeof post.tags === 'string' && post.tags.toLowerCase() === 'blogs')

const LatestArticles = () => {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        let active = true
        blogAPI.getAll({ page: 1, limit: 20 })
            .then((response) => {
                const all = response?.data?.blogs || []
                if (active) setPosts(all.filter(isBlog).slice(0, 3))
            })
            .catch(() => { if (active) setPosts([]) })
        return () => { active = false }
    }, [])

    if (posts.length === 0) return null

    const formatDate = (d) =>
        new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

    return (
        <section className="latest section-padding">
            <div className="container">
                <div className="section-head section-head-row">
                    <div>
                        <p className="eyebrow">Latest articles</p>
                        <h2 className="section-title">From the ShareVix blog</h2>
                    </div>
                    <Link to="/blogs" className="text-link">
                        View all articles <ArrowRight size={16} />
                    </Link>
                </div>

                <div className={`latest-grid${posts.length === 1 ? ' latest-grid-single' : ''}`}>
                    {posts.map((post) => (
                        <Link to={`/blogs?post=${post.id}`} className="latest-card" key={post.id}>
                            <div className="latest-image">
                                {post.featured_image_url
                                    ? <img src={post.featured_image_url} alt={post.title} />
                                    : <div className="latest-image-empty" />}
                            </div>
                            <div className="latest-body">
                                {post.category && <span className="latest-category">{post.category}</span>}
                                <h3>{post.title}</h3>
                                {posts.length === 1 && post.description && (
                                    <p className="latest-excerpt">{post.description}</p>
                                )}
                                <span className="latest-date">
                                    <Calendar size={14} /> {formatDate(post.created_at)}
                                </span>
                                {posts.length === 1 && (
                                    <span className="text-link">Read article <ArrowRight size={16} /></span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default LatestArticles
