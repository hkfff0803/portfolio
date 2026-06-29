const gridContainer = document.getElementById('works-grid');

if (!gridContainer) {
    console.error('❌ 错误：找不到 id 为 "works-grid" 的容器！');
    throw new Error('工作网格容器不存在');
}

function getLikesData() {
    const stored = localStorage.getItem('myWorksLikes');
    return stored ? JSON.parse(stored) : {};
}

function saveLikesData(data) {
    localStorage.setItem('myWorksLikes', JSON.stringify(data));
}

function renderWorks(worksArray) {
    if (!worksArray) {
        console.error('❌ 错误：传入的数据是 undefined！');
        return;
    }
    const likesData = getLikesData();
    gridContainer.innerHTML = '';
    worksArray.forEach(work => {
        const workCard = document.createElement('div');
        workCard.className = 'work-card';
        const likeCount = likesData[work.id] || 0;
        workCard.innerHTML = `
            <a href="${work.url}" target="_blank" style="text-decoration: none; color: inherit; display: block;">
                <img src="${work.image}" alt="${work.title}">
                <div class="card-body">
                    <span class="category" style="background-color: ${work.category === '视频' ? '#f8bbd0' : '#bbdefb'};">${work.category}</span>
                    <h3>${work.title}</h3>
                    <p>${work.description}</p>
                    <div class="card-footer">
                        <span class="likes" data-id="${work.id}">
                            ❤️ ${likeCount}
                        </span>
                    </div>
                </div>
            </a>
        `;
        gridContainer.appendChild(workCard);
    });
    console.log('✅ 渲染完成！共生成 ' + worksArray.length + ' 张卡片');
}

renderWorks(window.worksData);

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        const filterValue = this.dataset.filter;
        let filteredData;
        if (filterValue === 'all') {
            filteredData = window.worksData;
        } else {
            filteredData = window.worksData.filter(item => item.category === filterValue);
        }
        renderWorks(filteredData);
    });
});

gridContainer.addEventListener('click', function(e) {
    const likesSpan = e.target.closest('.likes');
    if (!likesSpan) return;
    const workId = likesSpan.dataset.id;
    if (!workId) return;
    const likesData = getLikesData();
    if (likesData[workId]) {
        likesData[workId] += 1;
    } else {
        likesData[workId] = 1;
    }
    saveLikesData(likesData);
    likesSpan.innerHTML = `❤️ ${likesData[workId]}`;
    e.stopPropagation();
});