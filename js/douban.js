// 豆瓣热门电影电视剧推荐功能
// 豆瓣标签列表 - 修改为默认标签
let defaultMovieTags = ['热门', '最新', '经典', '豆瓣高分', '冷门佳片', '香港', '华语', '欧美', '韩国', '日本', '动作', '喜剧', '日综', '爱情', '科幻', '悬疑', '恐怖', '治愈', '战争'];
let defaultTvTags = ['热门', '美剧', '英剧', '韩剧', '日剧', '国产剧', '港剧', '日本动画', '综艺', '纪录片'];
// 个人收藏动画默认标签
let defaultAnime = ['热门', '龙珠', '名侦探柯南', '火影忍者', '中华小当家', '厨神小当家', '哆啦A梦', '网球王子', '黑子的篮球', '魔神英雄传', '第一神拳', '铁臂阿童木', '头文字D ', '城市猎人', '猫和老鼠', '铁臂阿童木', '怪兽8号', '蓝色监狱', '米奇', '犬夜叉', '乐一通', '幽游白书', '四驱兄弟', '好逑双物语', '棒球英豪', '圣子到'];
// 个人收藏科幻默认标签
let defaultfiction = ['热门', '终结者','生化危机', 'X战警', '哥斯拉', '异形', '美国队长', '银河护卫队', '移动迷宫', '金刚狼', '指环王', '毒液', '蝙蝠侠', '黑客帝国', '独立日', '哥斯拉', '变形金刚', '流浪地球', '复仇者联盟', '星球大战', '铁血战士', '黑衣人', '我，机器人', '超人', '美国队长', '生化危机', '宝莱坞机器人', '刀锋战士', '第一滴血', '分歧者', '钢铁侠', '黑客帝国', '木乃伊', '叶问', '指环王', '地狱男爵', '喋血战士', '碟中谍', '独立日', '环太平洋', '星河战队', '速度与激情'];

// 用户标签列表 - 存储用户实际使用的标签（包含保留的系统标签和用户添加的自定义标签）
let movieTags = [];
let tvTags = [];
let animeTags = [];
let fictionTags = [];

// 加载用户标签
function loadUserTags() {
    try {
        // 尝试从本地存储加载用户保存的标签
        const savedMovieTags = localStorage.getItem('userMovieTags');
        const savedTvTags = localStorage.getItem('userTvTags');
        const savedAnimeTags = localStorage.getItem('userAnimeTags');
        const savedFictionTags = localStorage.getItem('userFictionTags');

        // 如果本地存储中有标签数据，则使用它
        if (savedMovieTags) {
            movieTags = JSON.parse(savedMovieTags);
        } else {
            movieTags = [...defaultMovieTags];
        }

        if (savedTvTags) {
            tvTags = JSON.parse(savedTvTags);
        } else {
            tvTags = [...defaultTvTags];
        }

        if (savedAnimeTags) {
            animeTags = JSON.parse(savedAnimeTags);
        } else {
            animeTags = [...defaultAnime];
        }

        if (savedFictionTags) {
            fictionTags = JSON.parse(savedFictionTags);
        } else {
            fictionTags = [...defaultfiction];
        }
    } catch (e) {
        console.error('加载标签失败：', e);
        // 初始化为默认值，防止错误
        movieTags = [...defaultMovieTags];
        tvTags = [...defaultTvTags];
        animeTags = [...defaultAnime];
        fictionTags = [...defaultfiction];
    }
}
// 保存用户标签
function saveUserTags() {
    try {
        localStorage.setItem('userMovieTags', JSON.stringify(movieTags));
        localStorage.setItem('userTvTags', JSON.stringify(tvTags));
        localStorage.setItem('userAnimeTags', JSON.stringify(animeTags));
        localStorage.setItem('userFictionTags', JSON.stringify(fictionTags));
    } catch (e) {
        console.error('保存标签失败：', e);
        showToast('保存标签失败', 'error');
    }
}
let doubanMovieTvCurrentSwitch = 'movie';
let doubanCurrentTag = '热门';
let doubanPageStart = 0;
const doubanPageSize = 16; // 一次显示的项目数量

// 初始化豆瓣功能
function initDouban() {
    // 设置豆瓣开关的初始状态
    const doubanToggle = document.getElementById('doubanToggle');
    if (doubanToggle) {
        const isEnabled = localStorage.getItem('doubanEnabled') === 'true';
        doubanToggle.checked = isEnabled;

        // 设置开关外观
        const toggleBg = doubanToggle.nextElementSibling;
        const toggleDot = toggleBg.nextElementSibling;
        if (isEnabled) {
            toggleBg.classList.add('bg-pink-600');
            toggleDot.classList.add('translate-x-6');
        }

        // 添加事件监听
        doubanToggle.addEventListener('change', function (e) {
            const isChecked = e.target.checked;
            localStorage.setItem('doubanEnabled', isChecked);

            // 更新开关外观
            if (isChecked) {
                toggleBg.classList.add('bg-pink-600');
                toggleDot.classList.add('translate-x-6');
            } else {
                toggleBg.classList.remove('bg-pink-600');
                toggleDot.classList.remove('translate-x-6');
            }

            // 更新显示状态
            updateDoubanVisibility();
        });

        // 初始更新显示状态
        updateDoubanVisibility();
        // 滚动到页面顶部
        window.scrollTo(0, 0);
    }
    // 加载用户标签
    loadUserTags();
    // 渲染电影/电视剧切换
    renderDoubanMovieTvSwitch();

    // 渲染豆瓣标签
    renderDoubanTags();

    // 换一批按钮事件监听
    setupDoubanRefreshBtn();

    // 初始加载热门内容
    if (localStorage.getItem('doubanEnabled') === 'true') {
        renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
    }
}
// 根据设置更新豆瓣区域的显示状态
function updateDoubanVisibility() {
    const doubanArea = document.getElementById('doubanArea');
    if (!doubanArea) return;

    const isEnabled = localStorage.getItem('doubanEnabled') === 'true';
    const isSearching = document.getElementById('resultsArea') &&
        !document.getElementById('resultsArea').classList.contains('hidden');

    // 只有在启用且没有搜索结果显示时才显示豆瓣区域
    if (isEnabled && !isSearching) {
        doubanArea.classList.remove('hidden');
        // 如果豆瓣结果为空，重新加载
        if (document.getElementById('douban-results').children.length === 0) {
            renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
        }
    } else {
        doubanArea.classList.add('hidden');
    }
}
// 只填充搜索框，不执行搜索，让用户自主决定搜索时机
function fillSearchInput(title) {
    if (!title) return;

    // 安全处理标题，防止XSS
    const safeTitle = title
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const input = document.getElementById('searchInput');
    if (input) {
        input.value = safeTitle;

        // 聚焦搜索框，便于用户立即使用键盘操作
        input.focus();

        // 显示一个提示，告知用户点击搜索按钮进行搜索
        showToast('已填充搜索内容，点击搜索按钮开始搜索', 'info');
    }
}
// 填充搜索框并执行搜索
function fillAndSearch(title) {
    if (!title) return;

    // 安全处理标题，防止XSS
    const safeTitle = title
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const input = document.getElementById('searchInput');
    if (input) {
        input.value = safeTitle;
        search(); // 使用已有的search函数执行搜索

        // 同时更新浏览器URL，使其反映当前的搜索状态
        try {
            // 使用URI编码确保特殊字符能够正确显示
            const encodedQuery = encodeURIComponent(safeTitle);
            // 使用HTML5 History API更新URL，不刷新页面
            window.history.pushState(
                { search: safeTitle },
                `搜索: ${safeTitle} - LibreTV`,
                `/s=${encodedQuery}`
            );
            // 更新页面标题
            document.title = `搜索: ${safeTitle} - LibreTV`;
        } catch (e) {
            console.error('更新浏览器历史失败:', e);
        }
    }
}
// 填充搜索框，确保豆瓣资源API被选中，然后执行搜索
async function fillAndSearchWithDouban(title) {
    if (!title) return;

    // 安全处理标题，防止XSS
    const safeTitle = title
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    // 确保豆瓣资源API被选中
    if (typeof selectedAPIs !== 'undefined' && !selectedAPIs.includes('dbzy')) {
        // 在设置中勾选豆瓣资源API复选框
        const doubanCheckbox = document.querySelector('input[id="api_dbzy"]');
        if (doubanCheckbox) {
            doubanCheckbox.checked = true;

            // 触发updateSelectedAPIs函数以更新状态
            if (typeof updateSelectedAPIs === 'function') {
                updateSelectedAPIs();
            } else {
                // 如果函数不可用，则手动添加到selectedAPIs
                selectedAPIs.push('dbzy');
                localStorage.setItem('selectedAPIs', JSON.stringify(selectedAPIs));

                // 更新选中API计数（如果有这个元素）
                const countEl = document.getElementById('selectedAPICount');
                if (countEl) {
                    countEl.textContent = selectedAPIs.length;
                }
            }

            showToast('已自动选择豆瓣资源API', 'info');
        }
    }

    // 填充搜索框并执行搜索
    const input = document.getElementById('searchInput');
    if (input) {
        input.value = safeTitle;
        await search(); // 使用已有的search函数执行搜索

        // 更新浏览器URL，使其反映当前的搜索状态
        try {
            // 使用URI编码确保特殊字符能够正确显示
            const encodedQuery = encodeURIComponent(safeTitle);
            // 使用HTML5 History API更新URL，不刷新页面
            window.history.pushState(
                { search: safeTitle },
                `搜索: ${safeTitle} - LibreTV`,
                `/s=${encodedQuery}`
            );
            // 更新页面标题
            document.title = `搜索: ${safeTitle} - LibreTV`;
        } catch (e) {
            console.error('更新浏览器历史失败:', e);
        }
        if (window.innerWidth <= 768) {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
}

// 获取当前模式对应的标签数组
function getCurrentTags() {
    switch (doubanMovieTvCurrentSwitch) {
        case 'movie': return movieTags;
        case 'tv': return tvTags;
        case 'anime': return animeTags;
        case 'fiction': return fictionTags;
        default: return movieTags;
    }
}

// 获取当前模式对应的默认标签数组
function getDefaultTags() {
    switch (doubanMovieTvCurrentSwitch) {
        case 'movie': return defaultMovieTags;
        case 'tv': return defaultTvTags;
        case 'anime': return defaultAnime;
        case 'fiction': return defaultfiction;
        default: return defaultMovieTags;
    }
}

// 获取模式显示名称
function getModeShowName() {
    switch (doubanMovieTvCurrentSwitch) {
        case 'movie': return '电影';
        case 'tv': return '电视剧';
        case 'anime': return '个人收藏动画';
        case 'fiction': return '个人收藏科幻';
        default: return '电影';
    }
}

// 渲染电影/电视剧切换器
function renderDoubanMovieTvSwitch() {
    // 获取切换按钮元素
    const movieToggle = document.getElementById('douban-movie-toggle');
    const tvToggle = document.getElementById('douban-tv-toggle');
    const animeToggle = document.getElementById('douban-anime-toggle');
    const fictionToggle = document.getElementById('douban-fiction-toggle');
    if (!movieToggle || !tvToggle || !animeToggle || !fictionToggle) return;

    // 统一重置全部按钮样式
    function resetAllToggleStyle() {
        [movieToggle, tvToggle, animeToggle, fictionToggle].forEach(el => {
            el.classList.remove('bg-pink-600', 'text-white');
            el.classList.add('text-gray-300');
        });
    }

    movieToggle.addEventListener('click', function () {
        if (doubanMovieTvCurrentSwitch !== 'movie') {
            resetAllToggleStyle();
            movieToggle.classList.add('bg-pink-600', 'text-white');
            movieToggle.classList.remove('text-gray-300');
            doubanMovieTvCurrentSwitch = 'movie';
            doubanCurrentTag = '热门';
            doubanPageStart = 0;
            renderDoubanTags();
            setupDoubanRefreshBtn();
            if (localStorage.getItem('doubanEnabled') === 'true') {
                renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
            }
        }
    });

    tvToggle.addEventListener('click', function () {
        if (doubanMovieTvCurrentSwitch !== 'tv') {
            resetAllToggleStyle();
            tvToggle.classList.add('bg-pink-600', 'text-white');
            tvToggle.classList.remove('text-gray-300');
            doubanMovieTvCurrentSwitch = 'tv';
            doubanCurrentTag = '热门';
            doubanPageStart = 0;
            renderDoubanTags();
            setupDoubanRefreshBtn();
            if (localStorage.getItem('doubanEnabled') === 'true') {
                renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
            }
        }
    });

    animeToggle.addEventListener('click', function () {
        if (doubanMovieTvCurrentSwitch !== 'anime') {
            resetAllToggleStyle();
            animeToggle.classList.add('bg-pink-600', 'text-white');
            animeToggle.classList.remove('text-gray-300');
            doubanMovieTvCurrentSwitch = 'anime';
            doubanCurrentTag = '热门';
            doubanPageStart = 0;
            renderDoubanTags();
            setupDoubanRefreshBtn();
            if (localStorage.getItem('doubanEnabled') === 'true') {
                renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
            }
        }
    });

    fictionToggle.addEventListener('click', function () {
        if (doubanMovieTvCurrentSwitch !== 'fiction') {
            resetAllToggleStyle();
            fictionToggle.classList.add('bg-pink-600', 'text-white');
            fictionToggle.classList.remove('text-gray-300');
            doubanMovieTvCurrentSwitch = 'fiction';
            doubanCurrentTag = '热门';
            doubanPageStart = 0;
            renderDoubanTags();
            setupDoubanRefreshBtn();
            if (localStorage.getItem('doubanEnabled') === 'true') {
                renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
            }
        }
    });
}

// 渲染豆瓣标签选择器
function renderDoubanTags() {
    const tagContainer = document.getElementById('douban-tags');
    if (!tagContainer) return;
    const currentTags = getCurrentTags();

    // 清空标签容器
    tagContainer.innerHTML = '';
    // 先添加标签管理按钮
    const manageBtn = document.createElement('button');
    manageBtn.className = 'py-1.5 px-3.5 rounded text-sm font-medium transition-all duration-300 bg-[#1a1a1a] text-gray-300 hover:bg-pink-700 hover:text-white border border-[#333] hover:border-white';
    manageBtn.innerHTML = '<span class="flex items-center"><svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>管理标签</span>';
    manageBtn.onclick = function () {
        showTagManageModal();
    };
    tagContainer.appendChild(manageBtn);
    // 添加所有标签
    currentTags.forEach(tag => {
        const btn = document.createElement('button');
        let btnClass = 'py-1.5 px-3.5 rounded text-sm font-medium transition-all duration-300 border ';
        if (tag === doubanCurrentTag) {
            btnClass += 'bg-pink-600 text-white shadow-md border-white';
        } else {
            btnClass += 'bg-[#1a1a1a] text-gray-300 hover:bg-pink-700 hover:text-white border-[#333] hover:border-white';
        }
        btn.className = btnClass;
        btn.textContent = tag;
        btn.onclick = function () {
            if (doubanCurrentTag !== tag) {
                doubanCurrentTag = tag;
                doubanPageStart = 0;
                renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
                renderDoubanTags();
            }
        };
        tagContainer.appendChild(btn);
    });
}

// 设置换一批按钮事件
function setupDoubanRefreshBtn() {
    const btn = document.getElementById('douban-refresh');
    if (!btn) return;
    btn.onclick = function () {
        doubanPageStart += doubanPageSize;
        if (doubanPageStart > 9 * doubanPageSize) {
            doubanPageStart = 0;
        }
        renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
    };
}

function fetchDoubanTags() {
    // 个人收藏模式，不去拉远程豆瓣标签，直接使用本地
    if (doubanMovieTvCurrentSwitch === 'anime' || doubanMovieTvCurrentSwitch === 'fiction') {
        return;
    }
    const movieTagsTarget = `https://movie.douban.com/j/search_tags?type=movie`
    fetchDoubanData(movieTagsTarget)
        .then(data => {
            movieTags = data.tags;
            if (doubanMovieTvCurrentSwitch === 'movie') {
                renderDoubanTags();
            }
        })
        .catch(error => {
            console.error("获取豆瓣热门电影标签失败：", error);
        });
    const tvTagsTarget = `https://movie.douban.com/j/search_tags?type=tv`
    fetchDoubanData(tvTagsTarget)
        .then(data => {
            tvTags = data.tags;
            if (doubanMovieTvCurrentSwitch === 'tv') {
                renderDoubanTags();
            }
        })
        .catch(error => {
            console.error("获取豆瓣热门电视剧标签失败：", error);
        });
}

// 渲染热门推荐内容
function renderRecommend(tag, pageLimit, pageStart) {
    const container = document.getElementById("douban-results");
    if (!container) return;
    const loadingOverlayHTML = `
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-10">
            <div class="flex items-center justify-center">
                <div class="w-6 h-6 border-2 border-pink-500 border-t-transparent rounded-full animate-spin inline-block"></div>
                <span class="text-pink-500 ml-4">加载中...</span>
            </div>
        </div>
    `;
    container.classList.add("relative");
    container.insertAdjacentHTML('beforeend', loadingOverlayHTML);

    let target;
    let useSuggest = false;
    // 个人收藏模式：标签当做搜索关键词，调用豆瓣建议搜索接口（subject_suggest），不再使用 tag 参数
    if (doubanMovieTvCurrentSwitch === 'anime' || doubanMovieTvCurrentSwitch === 'fiction') {
        if (tag === "热门") {
            // 热门还是走标签列表
            let apiType = doubanMovieTvCurrentSwitch === 'anime' ? 'tv' : 'movie';
            target = `https://movie.douban.com/j/search_subjects?type=${apiType}&tag=${encodeURIComponent(tag)}&sort=recommend&page_limit=${pageLimit}&page_start=${pageStart}`;
        } else {
            // 非热门：作为关键词走 suggest 搜索接口
            useSuggest = true;
            target = `https://movie.douban.com/j/subject_suggest?q=${encodeURIComponent(tag)}`;
        }
    } else {
        // 普通电影电视剧模式保持不变
        let apiType = doubanMovieTvCurrentSwitch;
        target = `https://movie.douban.com/j/search_subjects?type=${apiType}&tag=${encodeURIComponent(tag)}&sort=recommend&page_limit=${pageLimit}&page_start=${pageStart}`;
    }

    fetchDoubanData(target)
        .then(data => {
            if (useSuggest) {
                // subject_suggest 返回数组，规整成卡片通用结构
                const list = Array.isArray(data) ? data : [];
                const subjects = list.map(it => ({
                    title: it.title || '',
                    rate: '',
                    cover: it.img || '',
                    url: it.url || '',
                    episodes_info: it.episode || it.year || '',
                    sub_title: it.sub_title || ''
                }));
                renderDoubanCards({ subjects }, container);
            } else {
                renderDoubanCards(data, container);
            }
        })
        .catch(error => {
            console.error("获取豆瓣数据失败：", error);
            container.innerHTML = `
                <div class="col-span-full text-center py-8">
                    <div class="text-red-400">❌ 获取豆瓣数据失败，请稍后重试</div>
                    <div class="text-gray-500 text-sm mt-2">提示：使用VPN可能有助于解决此问题</div>
                </div>
            `;
        });
}

async function fetchDoubanData(url) {
    // 添加超时控制
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10秒超时

    const fetchOptions = {
        signal: controller.signal,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
            'Referer': 'https://movie.douban.com/',
            'Accept': 'application/json, text/plain, */*',
        }
    };
    try {
        const proxiedUrl = await window.ProxyAuth?.addAuthToProxyUrl ?
            await window.ProxyAuth.addAuthToProxyUrl(PROXY_URL + encodeURIComponent(url)) :
            PROXY_URL + encodeURIComponent(url);

        const response = await fetch(proxiedUrl, fetchOptions);
        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return await response.json();
    } catch (err) {
        console.error("豆瓣 API 请求失败（直接代理）：", err);
        const fallbackUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
        try {
            const fallbackResponse = await fetch(fallbackUrl);
            if (!fallbackResponse.ok) {
                throw new Error(`备用API请求失败! 状态: ${fallbackResponse.status}`);
            }
            const data = await fallbackResponse.json();
            if (data && data.contents) {
                return JSON.parse(data.contents);
            } else {
                throw new Error("无法获取有效数据");
            }
        } catch (fallbackErr) {
            console.error("豆瓣 API 备用请求也失败：", fallbackErr);
            throw fallbackErr;
        }
    }
}

function escapeDoubanInlineJsValue(value) {
    return String(value || '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\r/g, '\\r')
        .replace(/\n/g, '\\n')
        .replace(/</g, '\\x3C')
        .replace(/>/g, '\\x3E');
}
function escapeDoubanHtmlAttribute(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 抽取渲染豆瓣卡片的逻辑到单独函数
function renderDoubanCards(data, container) {
    const fragment = document.createDocumentFragment();
    if (!data.subjects || data.subjects.length === 0) {
        const emptyEl = document.createElement("div");
        emptyEl.className = "col-span-full text-center py-8";
        emptyEl.innerHTML = `
            <div class="text-pink-500">❌ 暂无数据，请尝试其他分类或刷新</div>
        `;
        fragment.appendChild(emptyEl);
    } else {
        data.subjects.forEach(item => {
            const card = document.createElement("div");
            card.className = "bg-[#111] hover:bg-[#222] transition-all duration-300 rounded-lg overflow-hidden flex flex-col transform hover:scale-105 shadow-md hover:shadow-lg";
            const safeTitle = item.title
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
            const hasRate = item.rate && String(item.rate).trim() !== '';
            const safeRate = (item.rate || '暂无')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
            const safeMeta = (item.episodes_info || '')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
            const originalCoverUrl = item.cover || '';
            const safeCoverAttr = escapeDoubanHtmlAttribute(originalCoverUrl);
            const safeCoverUrl = escapeDoubanInlineJsValue(originalCoverUrl);
            const metaBadge = hasRate
                ? `<span class="text-yellow-400">★</span> ${safeRate}`
                : (safeMeta ? safeMeta : '');
            card.innerHTML = `
                <div class="relative w-full aspect-[2/3] overflow-hidden cursor-pointer" onclick="fillAndSearchWithDouban('${safeTitle}')">
                    <img src="${safeCoverAttr}" alt="${safeTitle}"
                        class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        onerror="window.loadProxiedImage ? window.loadProxiedImage(this, '${safeCoverUrl}') : (this.onerror=null);"
                        loading="lazy" referrerpolicy="no-referrer">
                    <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                    ${metaBadge ? `<div class="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-sm">${metaBadge}</div>` : ''}
                    <div class="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-sm hover:bg-[#333] transition-colors">
                        <a href="${item.url}" target="_blank" rel="noopener noreferrer" title="在豆瓣查看" onclick="event.stopPropagation();">
                            🔗
                        </a>
                    </div>
                </div>
                <div class="p-2 text-center bg-[#111]">
                    <button onclick="fillAndSearchWithDouban('${safeTitle}')"
                            class="text-sm font-medium text-white truncate w-full hover:text-pink-400 transition"
                            title="${safeTitle}">
                        ${safeTitle}
                    </button>
                </div>
            `;
            fragment.appendChild(card);
        });
    }
    container.innerHTML = "";
    container.appendChild(fragment);
}

// 重置到首页
function resetToHome() {
    resetSearchArea();
    updateDoubanVisibility();
}

// 加载豆瓣首页内容
document.addEventListener('DOMContentLoaded', initDouban);

// 显示标签管理模态框
function showTagManageModal() {
    let modal = document.getElementById('tagManageModal');
    if (modal) {
        document.body.removeChild(modal);
    }
    modal = document.createElement('div');
    modal.id = 'tagManageModal';
    modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-40';

    const currentTags = getCurrentTags();
    const defaultTags = getDefaultTags();
    const modeName = getModeShowName();

    modal.innerHTML = `
        <div class="bg-[#191919] rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto relative">
            <button id="closeTagModal" class="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">&times;</button>
            <h3 class="text-xl font-bold text-white mb-4">标签管理 (${modeName})</h3>
            <div class="mb-4">
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-lg font-medium text-gray-300">标签列表</h4>
                    <button id="resetTagsBtn" class="text-xs px-2 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded">
                        恢复默认标签
                    </button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4" id="tagsGrid">
                    ${currentTags.length ? currentTags.map(tag => {
        const canDelete = tag !== '热门';
        return `
                            <div class="bg-[#1a1a1a] text-gray-300 py-1.5 px-3 rounded text-sm font-medium flex justify-between items-center group">
                                <span>${tag}</span>
                                ${canDelete ?
                `<button class="delete-tag-btn text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" data-tag="${tag}">✕</button>` :
                `<span class="text-gray-500 text-xs italic opacity-0 group-hover:opacity-100">必需</span>`
            }
                            </div>
                        `;
    }).join('') :
        `<div class="col-span-full text-center py-4 text-gray-500">无标签，请添加或恢复默认</div>`}
                </div>
            </div>
            <div class="border-t border-gray-700 pt-4">
                <h4 class="text-lg font-medium text-gray-300 mb-3">添加新标签</h4>
                <form id="addTagForm" class="flex items-center">
                    <input type="text" id="newTagInput" placeholder="输入标签名称..."
                           class="flex-1 bg-[#222] text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-pink-500">
                    <button type="submit" class="ml-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded">添加</button>
                </form>
                <p class="text-xs text-gray-500 mt-2">提示：标签名称不能为空，不能重复，不能包含特殊字符</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => {
        document.getElementById('newTagInput').focus();
    }, 100);

    document.getElementById('closeTagModal').addEventListener('click', function () {
        document.body.removeChild(modal);
    });
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    document.getElementById('resetTagsBtn').addEventListener('click', function () {
        resetTagsToDefault();
        showTagManageModal();
    });
    const deleteButtons = document.querySelectorAll('.delete-tag-btn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const tagToDelete = this.getAttribute('data-tag');
            deleteTag(tagToDelete);
            showTagManageModal();
        });
    });
    document.getElementById('addTagForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const input = document.getElementById('newTagInput');
        const newTag = input.value.trim();
        if (newTag) {
            addTag(newTag);
            input.value = '';
            showTagManageModal();
        }
    });
}

// 添加标签
function addTag(tag) {
    const safeTag = tag
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    const currentTags = getCurrentTags();
    const exists = currentTags.some(existingTag => existingTag.toLowerCase() === safeTag.toLowerCase());
    if (exists) {
        showToast('标签已存在', 'warning');
        return;
    }
    switch (doubanMovieTvCurrentSwitch) {
        case 'movie': movieTags.push(safeTag); break;
        case 'tv': tvTags.push(safeTag); break;
        case 'anime': animeTags.push(safeTag); break;
        case 'fiction': fictionTags.push(safeTag); break;
    }
    saveUserTags();
    renderDoubanTags();
    showToast('标签添加成功', 'success');
}

// 删除标签
function deleteTag(tag) {
    if (tag === '热门') {
        showToast('热门标签不能删除', 'warning');
        return;
    }
    const currentTags = getCurrentTags();
    const index = currentTags.indexOf(tag);
    if (index !== -1) {
        currentTags.splice(index, 1);
        saveUserTags();
        if (doubanCurrentTag === tag) {
            doubanCurrentTag = '热门';
            doubanPageStart = 0;
            renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
        }
        renderDoubanTags();
        showToast('标签删除成功', 'success');
    }
}

// 重置为默认标签
function resetTagsToDefault() {
    switch (doubanMovieTvCurrentSwitch) {
        case 'movie':
            movieTags = [...defaultMovieTags];
            break;
        case 'tv':
            tvTags = [...defaultTvTags];
            break;
        case 'anime':
            animeTags = [...defaultAnime];
            break;
        case 'fiction':
            fictionTags = [...defaultfiction];
            break;
    }
    doubanCurrentTag = '热门';
    doubanPageStart = 0;
    saveUserTags();
    renderDoubanTags();
    renderRecommend(doubanCurrentTag, doubanPageSize, doubanPageStart);
    showToast('已恢复默认标签', 'success');
}
