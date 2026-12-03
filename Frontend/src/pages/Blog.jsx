import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Calendar, User, Search, Loader, AlertCircle, ArrowRight, ChevronRight, FileText, Download } from "lucide-react";
import "../styles/Blog.css";
import { blogAPI } from "../services/api";
import { useSEO } from "../lib/seo";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedPdfUrl, setSelectedPdfUrl] = useState(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedPostId = searchParams.get("post");

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!selectedPost || isMobile) return;

    const firstDocument = selectedPost.media?.find((m) => m.asset_type === "document");
    if (firstDocument?.url) {
      setSelectedPdfUrl(firstDocument.url);
    }
  }, [selectedPost, isMobile]);

  const openPost = (post) => {
    setSelectedPost(post);
    setSearchParams({ post: String(post.id) });
    window.scrollTo(0, 0);
  };

  const closePost = () => {
    setSelectedPost(null);
    setSearchParams({});
  };

  // Keep the open article in step with the address bar (browser back/forward).
  useEffect(() => {
    if (!blogs.length) return;
    if (!requestedPostId) {
      if (selectedPost) setSelectedPost(null);
      return;
    }
    if (!selectedPost || String(selectedPost.id) !== requestedPostId) {
      const match = blogs.find((post) => String(post.id) === requestedPostId);
      if (match) setSelectedPost(match);
    }
  }, [requestedPostId, blogs]);

  useSEO(
    selectedPost
      ? {
          title: selectedPost.title,
          description: selectedPost.description || String(selectedPost.content || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300),
          path: `/blogs?post=${selectedPost.id}`,
          image: selectedPost.featured_image_url,
        }
      : {
          title: "Blogs: Options Mathematics Articles",
          description: "Articles on the mathematics of options: put-call parity, Black-Scholes, the Greeks, implied volatility, the volatility index, arbitrage and how to use the ShareVix calculators.",
          path: "/blogs",
        }
  );

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await blogAPI.getAll({ page: 1, limit: 100 });
      const allBlogs = response.data.blogs || [];
      // Filter to show only Blogs-tagged content (exclude Reports)
      const blogsOnly = allBlogs.filter(post =>
        !post.tags ||
        post.tags.length === 0 ||
        (Array.isArray(post.tags) && post.tags.some(t => t.toLowerCase() === 'blogs')) ||
        (typeof post.tags === 'string' && post.tags.toLowerCase() === 'blogs')
      );
      setBlogs(blogsOnly);
      if (requestedPostId) {
        const requested = blogsOnly.find((post) => String(post.id) === requestedPostId);
        if (requested) setSelectedPost(requested);
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setError("Failed to load blog posts. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const stripHtml = (html) => {
    if (!html) return "";
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const getAuthorName = (post) => {
    return post.author_name || post.users?.name || "Unknown";
  };

  const filteredBlogs = blogs.filter(post =>
    (post.title && typeof post.title === 'string' && post.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (post.description && typeof post.description === 'string' && post.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (post.content && typeof post.content === 'string' && stripHtml(post.content).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handlePdfAction = (pdfUrl) => {
    if (isMobile) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setSelectedPdfUrl(pdfUrl);
  };

  const handlePdfDownload = async (pdfUrl) => {
    try {
      const response = await fetch(pdfUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = pdfUrl.split("/").pop() || "document.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      window.open(pdfUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (selectedPost) {
    return (
      <div className="blog-page">
        <section className="single-post-hero">
          <div className="container">
            <button
              className="back-btn"
              onClick={closePost}
            >
              <ChevronRight size={20} /> Back to All Articles
            </button>
          </div>
        </section>

        <section className="single-post-section">
          <div className="container">
            <article className="single-post">
              <div className="post-header">
                <h1>{selectedPost.title}</h1>
                <div className="post-meta-single">
                  <span className="meta-badge">
                    <Calendar size={16} />
                    {formatDate(selectedPost.created_at)}
                  </span>
                  <span className="meta-badge">
                    <User size={16} />
                    {getAuthorName(selectedPost)}
                  </span>
                </div>
              </div>

              {selectedPost.featured_image_url && (
                <div className="featured-image-wrapper">
                  <img
                    src={selectedPost.featured_image_url}
                    alt={selectedPost.title}
                    className="featured-image"
                  />
                </div>
              )}

              <div className="post-content" dangerouslySetInnerHTML={{ __html: selectedPost.content }} />

              {selectedPost.media && selectedPost.media.length > 0 && selectedPost.media.some(m => m.asset_type === 'document') && (
                <div className="pdf-section">
                  {/* <h3>📄 Attached Documents</h3> */}
                  <div className="pdf-list">
                    {selectedPost.media
                      .filter(m => m.asset_type === 'document')
                      .map((pdf, index) => (
                        <div key={index} className="pdf-item">
                          <div className="pdf-item-info">
                            <FileText size={24} className="pdf-icon" />
                            <div className="pdf-details">
                              <p className="pdf-name">
                                {pdf.url.split('/').pop() || `Document ${index + 1}`}
                              </p>
                            </div>
                          </div>
                          {isMobile && (
                            <div className="pdf-actions">
                              <button
                                type="button"
                                className="open-btn"
                                title="Open PDF"
                                onClick={() => handlePdfAction(pdf.url)}
                              >
                                Open
                              </button>
                              <button
                                type="button"
                                className="download-btn"
                                title="Download PDF"
                                onClick={() => handlePdfDownload(pdf.url)}
                              >
                                <Download size={18} />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                  {!isMobile && selectedPdfUrl && (
                    <div className="pdf-viewer">
                      <div className="pdf-viewer-header">
                        <span>PDF Preview</span>
                      </div>
                      <div className="pdf-viewer-frame">
                        <iframe
                          src={selectedPdfUrl}
                          title="PDF preview"
                          className="pdf-viewer-iframe"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="post-footer">
                <button
                  className="back-btn-bottom"
                  onClick={closePost}
                >
                  <ChevronRight size={20} /> Back to Articles
                </button>
              </div>
            </article>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="blog-page">
      {/* Search & Filter Section */}
      <section className="blog-controls-section">
        <div className="container">
          <div className="controls-wrapper">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="results-count">
              {filteredBlogs.length} article{filteredBlogs.length !== 1 ? "s" : ""} found
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="blog-content-section">
        <div className="container">
          {error && (
            <div className="error-banner">
              <AlertCircle size={20} />
              <p>{error}</p>
              <button onClick={fetchBlogs} className="retry-btn">Retry</button>
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <Loader size={48} className="spinner" />
              <p>Loading articles...</p>
            </div>
          ) : filteredBlogs.length > 0 ? (
            <div className="blog-grid">
              {filteredBlogs.map(post => (
                <article key={post.id} className="blog-card">
                  <div className="blog-card-image">
                    {post.featured_image_url ? (
                      <img
                        src={post.featured_image_url}
                        alt={post.title}
                      />
                    ) : (
                      <div className="placeholder-image"></div>
                    )}
                    <div className="card-overlay"></div>
                  </div>

                  <div className="blog-card-content">
                    <div className="blog-card-meta">
                      <span className="meta-item">
                        <Calendar size={14} />
                        {formatDate(post.created_at)}
                      </span>
                      <span className="meta-item">
                        <User size={14} />
                        {getAuthorName(post)}
                      </span>
                    </div>

                    <h2>{post.title}</h2>

                    <p className="blog-card-excerpt">
                      {stripHtml(post.description || post.content).substring(0, 120)}...
                    </p>

                    <button
                      className="read-more-btn"
                      onClick={() => openPost(post)}
                    >
                      Read Article
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results-state">
              <div className="no-results-icon">🔍</div>
              <h3>No articles found</h3>
              <p>Try adjusting your search terms</p>
              <button
                className="clear-search-btn"
                onClick={() => setSearchTerm("")}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}