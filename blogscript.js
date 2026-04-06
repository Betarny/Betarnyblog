fetch('articles.json')
    .then(response => response.json())
    .then(articles => {
        const container = document.getElementById('articlesContainer');
        container.innerHTML = '';
        articles.forEach(article => {
            const card = document.createElement('div');
            card.className = 'article-card';
            card.innerHTML = `
                <h3>${article.title}</h3>
                <p>${article.summary}</p>
                <a href="${article.link}" target="_blank">阅读全文 →</a>
            `;
            container.appendChild(card);
        });
    });