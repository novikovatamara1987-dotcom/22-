const resultDiv = document.getElementById("result");

// ========== GET все посты ==========
async function getAllPosts() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500">Загрузка...</p>`;
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const posts = await res.json();

        let html = "<h3 class='text-xl font-bold mb-4'>📦 Посты (первые 10)</h3>";
        posts.slice(0, 10).forEach(post => {
            html += `
                <div class="border p-4 rounded bg-white dark:bg-gray-800 shadow">
                    <h4 class="font-bold">${post.title}</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-300">${post.body}</p>
                    <div class="text-xs text-gray-400 mt-2">userId: ${post.userId} | postId: ${post.id}</div>
                </div>
            `;
        });
        resultDiv.innerHTML = html;
    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-500">❌ Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

// ========== POST создать пост ==========
async function createPost() {
    const newPost = {
        title: "Новый пост",
        body: "Содержание нового поста",
        userId: 1
    };

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPost)
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        resultDiv.innerHTML = `<pre class="bg-black text-green-400 p-4 rounded">✅ Пост создан:\n${JSON.stringify(data, null, 2)}</pre>`;
    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-500">❌ Ошибка: ${err.message}</p>`;
    }
}

// ========== PUT обновить пост ==========
async function updatePost() {
    const updated = {
        id: 1,
        title: "Обновлённый заголовок",
        body: "Обновлённое содержание",
        userId: 1
    };

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated)
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        resultDiv.innerHTML = `<pre class="bg-black text-yellow-400 p-4 rounded">✏️ Пост обновлён:\n${JSON.stringify(data, null, 2)}</pre>`;
    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-500">❌ Ошибка: ${err.message}</p>`;
    }
}

// ========== Привязка к кнопкам ==========
document.getElementById("getPosts").addEventListener("click", getAllPosts);
document.getElementById("createPost").addEventListener("click", createPost);
document.getElementById("updatePost").addEventListener("click", updatePost);