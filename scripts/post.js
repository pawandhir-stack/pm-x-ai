(function () {
  const {
    escapeHtml,
    renderPostBody,
    getFormatIcon,
    getPostUrl,
    loadSiteData,
    initThemeToggle
  } = window.PM_AI_SHARED;

  function renderNotFound(articleEl, posts) {
    document.title = "Entry Not Found — PM × AI";
    articleEl.innerHTML = `
      <div class="post-not-found">
        <div class="section-kicker">404 · Entry Not Found</div>
        <h1 class="post-title">We couldn't find that post.</h1>
        <p class="post-excerpt">
          The link may be outdated or the post ID may have changed. Browse the latest essays, teardowns, and video interviews below.
        </p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; justify-content: center;">
          <a href="./index.html#content-feed" class="btn btn-primary">← Back to All Entries</a>
          <a href="./index.html#decision-matrix" class="btn btn-outline">Open Architecture Decision Matrix</a>
        </div>
      </div>
    `;
    renderMorePosts(posts.slice(0, 3));
  }

  function renderMorePosts(relatedPosts) {
    const section = document.getElementById("post-more-section");
    const grid = document.getElementById("post-more-grid");
    if (!section || !grid || !relatedPosts.length) return;

    section.hidden = false;
    grid.innerHTML = relatedPosts
      .map(
        (item) => `
        <article class="post-card">
          <div>
            <div class="post-meta">
              <span class="post-format-badge">${getFormatIcon(item.format)} ${escapeHtml(item.formatLabel)}</span>
              <span>${escapeHtml(item.date)} · ${escapeHtml(item.readTime)}</span>
            </div>
            <h3><a class="post-title-link" href="${getPostUrl(item.id)}">${escapeHtml(item.title)}</a></h3>
            <p>${escapeHtml(item.excerpt)}</p>
          </div>
          <div class="post-footer">
            <div class="crosspost-list" title="Cross-posted channels">
              ${(item.crossPosted || [])
                .map((platform) => `<span class="crosspost-chip">↗ ${escapeHtml(platform)}</span>`)
                .join("")}
            </div>
            <a class="btn btn-outline read-post-btn" href="${getPostUrl(item.id)}">
              ${item.format === "video" ? "Watch & Read →" : "Read Entry →"}
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderPost(post, allPosts) {
    const articleEl = document.getElementById("post-article");
    if (!articleEl) return;

    document.title = `${post.title} — PM × AI`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && post.excerpt) {
      metaDesc.setAttribute("content", post.excerpt);
    }

    const videoMarkup = post.youtubeId
      ? `
        <figure class="post-media">
          <div class="video-embed">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(post.youtubeId)}"
              title="${escapeHtml(post.title)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          ${
            post.heroVisual && post.heroVisual.caption
              ? `<figcaption class="post-caption">${escapeHtml(post.heroVisual.caption)}</figcaption>`
              : ""
          }
        </figure>
      `
      : "";

    const tagsMarkup =
      post.tags && post.tags.length
        ? `
          <div class="post-tags" aria-label="Topics">
            ${post.tags.map((tag) => `<span class="post-tag">#${escapeHtml(tag)}</span>`).join("")}
          </div>
        `
        : "";

    const ctaWorkbenchMarkup =
      post.id === "prompting-vs-rag-vs-finetuning-playbook"
        ? `
          <div class="post-callout">
            <div>
              <strong>Interactive Workbench</strong>
              <p>Score your product constraints across 6 dimensions and export a Markdown Architecture Brief for your PRD.</p>
            </div>
            <a href="./index.html#decision-matrix" class="btn btn-primary">Launch Decision Matrix →</a>
          </div>
        `
        : "";

    articleEl.innerHTML = `
      <header class="post-header">
        <div class="post-meta">
          <span class="post-format-badge">${getFormatIcon(post.format)} ${escapeHtml(post.pillarLabel)} · ${escapeHtml(post.formatLabel)}</span>
          <span>${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</span>
        </div>
        <h1 class="post-title">${escapeHtml(post.title)}</h1>
        ${post.excerpt ? `<p class="post-excerpt">${escapeHtml(post.excerpt)}</p>` : ""}
        ${tagsMarkup}
      </header>

      ${videoMarkup}

      <div class="post-body">
        ${renderPostBody(post.body)}
      </div>

      ${ctaWorkbenchMarkup}

      <footer class="post-meta-footer">
        <div class="crosspost-list">
          <span class="post-footer-label">Syndicated on:</span>
          ${(post.crossPosted || [])
            .map((platform) => `<span class="crosspost-chip">↗ ${escapeHtml(platform)}</span>`)
            .join("")}
        </div>
        <div class="post-footer-actions">
          <button type="button" class="btn btn-outline" id="copy-post-link-btn">
            ⎘ Copy Link
          </button>
          <a href="./index.html#content-feed" class="btn btn-outline">← All Entries</a>
        </div>
      </footer>
    `;

    const copyBtn = document.getElementById("copy-post-link-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          copyBtn.textContent = "✓ Link Copied";
          setTimeout(() => {
            copyBtn.textContent = "⎘ Copy Link";
          }, 2000);
        } catch (_) {
          copyBtn.textContent = "Copy URL from address bar";
        }
      });
    }

    const others = allPosts.filter((p) => p.id !== post.id);
    const samePillar = others.filter((p) => p.pillar === post.pillar);
    const differentPillar = others.filter((p) => p.pillar !== post.pillar);
    const related = [...samePillar, ...differentPillar].slice(0, 3);
    renderMorePosts(related);
  }

  async function initPostPage() {
    initThemeToggle();
    const articleEl = document.getElementById("post-article");
    if (!articleEl) return;

    const data = await loadSiteData();
    const posts = data.posts || [];
    const params = new URLSearchParams(window.location.search);
    const postId = params.get("id");

    const post = postId ? posts.find((p) => p.id === postId) : null;
    if (!post) {
      renderNotFound(articleEl, posts);
      return;
    }

    renderPost(post, posts);
  }

  document.addEventListener("DOMContentLoaded", initPostPage);
})();
