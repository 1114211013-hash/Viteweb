import '../scss/styles.scss'

const places = [
	{ id: 1, name: '景福宮', city: '首爾', area: '鐘路區', category: '歷史古蹟', description: '穿越光化門，走進朝鮮王朝的宮廷歲月。', image: 'photo-1548013146-72479768bada', tag: '初訪必去' },
	{ id: 2, name: '北村韓屋村', city: '首爾', area: '鐘路區', category: '文化街區', description: '在傳統韓屋屋瓦間，尋找首爾的舊日風景。', image: 'photo-1517154421773-0529f29ea451', tag: '散步地圖' },
	{ id: 3, name: 'N 首爾塔', city: '首爾', area: '龍山區', category: '城市地標', description: '登上南山頂端，把首爾夜色一次收藏。', image: 'photo-1546874177-9e664107314e', tag: '夜景推薦' },
	{ id: 4, name: '益善洞韓屋街', city: '首爾', area: '鐘路區', category: '文化街區', description: '老屋化身咖啡館與小店，巷弄裡藏著驚喜。', image: 'photo-1517248135467-4c7edcad34c4', tag: '巷弄探索' },
	{ id: 5, name: '聖水洞', city: '首爾', area: '城東區', category: '潮流街區', description: '從工業倉庫到潮流基地，感受首爾新日常。', image: 'photo-1441986300917-64674bd600d8', tag: '潮流熱點' },
	{ id: 6, name: '廣藏市場', city: '首爾', area: '鐘路區', category: '美食市場', description: '綠豆煎餅、麻藥飯捲，來一場舌尖旅行。', image: 'photo-1555939594-58d7cb561ad1', tag: '美食必訪' },
	{ id: 7, name: '漢江公園', city: '首爾', area: '汝矣島', category: '自然休閒', description: '買份外送炸雞，在江邊享受首爾人的週末。', image: 'photo-1473116763249-2faaef81ccda', tag: '愜意時光' },
	{ id: 8, name: '樂天世界塔', city: '首爾', area: '松坡區', category: '城市地標', description: '登上觀景台，俯瞰城市與漢江交織的天際線。', image: 'photo-1519501025264-65ba15a82390', tag: '高空視野' },
	{ id: 9, name: '海雲台海水浴場', city: '釜山', area: '海雲台區', category: '海岸風光', description: '沿著蔚藍海岸散步，感受釜山最迷人的海風。', image: 'photo-1507525428034-b723cf961d3e', tag: '海邊漫步' },
	{ id: 10, name: '甘川文化村', city: '釜山', area: '沙下區', category: '文化街區', description: '彩色屋舍沿山坡展開，像走進山海童話。', image: 'photo-1516483638261-f4dbaf036963', tag: '拍照打卡' },
	{ id: 11, name: '廣安里海水浴場', city: '釜山', area: '水營區', category: '海岸風光', description: '坐看廣安大橋點燈，享受海邊的微醺夜晚。', image: 'photo-1519046904884-53103b34b206', tag: '夜景推薦' },
	{ id: 12, name: '札嘎其市場', city: '釜山', area: '中區', category: '美食市場', description: '走進韓國最大海鮮市場，品嚐最新鮮的海味。', image: 'photo-1559339352-11d035aa65de', tag: '在地滋味' },
	{ id: 13, name: '城山日出峰', city: '濟州', area: '西歸浦市', category: '自然奇景', description: '登上火山凝灰岩頂端，迎接海平面上的日出。', image: 'photo-1500530855697-b586d89ba3ee', tag: '世界遺產' },
	{ id: 14, name: '漢拏山國立公園', city: '濟州', area: '濟州市', category: '自然奇景', description: '沿著山徑走進雲霧與林海，遇見島嶼最高峰。', image: 'photo-1464822759023-fed622ff2c3b', tag: '山林健行' },
	{ id: 15, name: '月汀里海邊', city: '濟州', area: '濟州市', category: '海岸風光', description: '薄荷色海水配上白色沙灘，療癒感剛剛好。', image: 'photo-1518837695005-2083093ee35b', tag: '海島慢活' },
	{ id: 16, name: '牛島', city: '濟州', area: '濟州市', category: '島嶼風光', description: '搭船來趟離島小旅行，騎著單車看海去。', image: 'photo-1501785888041-af3ef285b470', tag: '離島旅行' },
	{ id: 17, name: '佛國寺', city: '其他地區', area: '慶州', category: '歷史古蹟', description: '在千年石階與古寺之間，讀一段新羅故事。', image: 'photo-1518005020951-eccb494ad742', tag: '世界遺產' },
	{ id: 18, name: '大陵苑', city: '其他地區', area: '慶州', category: '歷史古蹟', description: '漫步古墳公園草坡，感受慶州靜謐的時光。', image: 'photo-1470252649378-9c29740c9fa8', tag: '古都散策' },
	{ id: 19, name: '全州韓屋村', city: '其他地區', area: '全州', category: '文化街區', description: '穿上韓服逛古村，再用一碗拌飯滿足味蕾。', image: 'photo-1523906834658-6e24ef2386f9', tag: '韓屋散策' },
	{ id: 20, name: '竹綠苑', city: '其他地區', area: '潭陽', category: '自然奇景', description: '走進竹林小徑，讓清新的綠意洗去旅途疲憊。', image: 'photo-1448375240586-882707db888b', tag: '森林療癒' },
]

const grid = document.querySelector('#destination-grid')
const searchInput = document.querySelector('#destination-search')
const resultsCount = document.querySelector('#results-count')
const emptyState = document.querySelector('#empty-state')
const savedCount = document.querySelector('#saved-count')
const savedFilter = document.querySelector('#saved-filter')
const filterButtons = [...document.querySelectorAll('.filter-chip')]
let activeFilter = '全部'
let showSavedOnly = false
let favorites = new Set()

try {
	favorites = new Set(JSON.parse(localStorage.getItem('korea-travel-favorites') || '[]'))
} catch {
	favorites = new Set()
}

const heartIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>'

function renderPlaces() {
	const query = searchInput.value.trim().toLocaleLowerCase('zh-Hant')
	const filtered = places.filter((place) => {
		const matchesRegion = activeFilter === '全部' || place.city === activeFilter
		const matchesSearch = `${place.name} ${place.city} ${place.area} ${place.category}`.toLocaleLowerCase('zh-Hant').includes(query)
		return matchesRegion && matchesSearch && (!showSavedOnly || favorites.has(place.id))
	})

	grid.innerHTML = filtered.map((place, index) => `
		<article class="destination-card" style="--card-delay: ${Math.min(index, 9) * 45}ms; --card-hue: ${135 + index * 19}deg">
			<a class="card-image-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.city} 韓國`)}" target="_blank" rel="noreferrer" aria-label="在地圖查看${place.name}">
				<img class="card-image" src="https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=900&q=82" alt="${place.name}景色" loading="lazy" onerror="this.classList.add('image-unavailable')">
				<span class="card-tag">${place.tag}</span>
				<span class="card-image-arrow" aria-hidden="true">↗</span>
			</a>
			<button class="favorite-button${favorites.has(place.id) ? ' is-favorite' : ''}" type="button" data-favorite="${place.id}" aria-label="${favorites.has(place.id) ? '取消收藏' : '收藏'}${place.name}" aria-pressed="${favorites.has(place.id)}">${heartIcon}</button>
			<div class="card-body">
				<div class="card-meta"><span>${place.city} <span class="meta-dot">·</span> ${place.area}</span><span class="card-category">${place.category}</span></div>
				<h3>${place.name}</h3>
				<p>${place.description}</p>
			</div>
		</article>
	`).join('')

	resultsCount.textContent = `為你找到 ${filtered.length} 個好去處`
	emptyState.hidden = filtered.length > 0
	grid.hidden = filtered.length === 0
	savedCount.textContent = favorites.size
}

filterButtons.forEach((button) => {
	button.addEventListener('click', () => {
		activeFilter = button.dataset.filter
		filterButtons.forEach((item) => item.classList.toggle('active', item === button))
		renderPlaces()
	})
})

searchInput.addEventListener('input', renderPlaces)
grid.addEventListener('click', (event) => {
	const button = event.target.closest('[data-favorite]')
	if (!button) return

	const id = Number(button.dataset.favorite)
	if (favorites.has(id)) favorites.delete(id)
	else favorites.add(id)

	try {
		localStorage.setItem('korea-travel-favorites', JSON.stringify([...favorites]))
	} catch {
		// Favorites still work for this page session when storage is unavailable.
	}
	renderPlaces()
})

savedFilter.addEventListener('click', () => {
	showSavedOnly = !showSavedOnly
	savedFilter.classList.toggle('active', showSavedOnly)
	savedFilter.setAttribute('aria-pressed', String(showSavedOnly))
	renderPlaces()
})

document.querySelector('#saved-shortcut').addEventListener('click', () => {
	showSavedOnly = true
	savedFilter.classList.add('active')
	savedFilter.setAttribute('aria-pressed', 'true')
	renderPlaces()
})

document.querySelector('#reset-search').addEventListener('click', () => {
	searchInput.value = ''
	activeFilter = '全部'
	showSavedOnly = false
	savedFilter.classList.remove('active')
	savedFilter.setAttribute('aria-pressed', 'false')
	filterButtons.forEach((button) => button.classList.toggle('active', button.dataset.filter === '全部'))
	renderPlaces()
})

document.addEventListener('keydown', (event) => {
	if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
		event.preventDefault()
		searchInput.focus()
	}
})

renderPlaces()