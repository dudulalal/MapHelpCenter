const API_URL = window.location.protocol.startsWith("http")
    ? `${window.location.origin}/api/regions`
    : "http://localhost:8080/api/regions";

const WORLD_ATLAS_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const TILE_PROVIDERS = [
    {
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        options: {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    },
    {
        url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        options: {
            maxZoom: 20,
            attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
        }
    }
];

const FALLBACK_REGIONS = [
    {
        id: "beijing",
        name: "北京",
        englishName: "Beijing",
        type: "城市",
        latitude: 39.9042,
        longitude: 116.4074,
        revealZoom: 1.34,
        summary: "古都轴线、胡同生活和现代城市节奏并置，适合展示历史文化与当代生活的交汇。",
        customs: ["春节逛庙会、看灯彩", "茶馆聊天与胡同漫步", "京剧、相声等传统演出"],
        foods: ["北京烤鸭", "炸酱面", "豆汁焦圈"],
        bestSeason: "9-10月",
        tags: ["历史", "都城", "北方"]
    },
    {
        id: "chengdu",
        name: "成都",
        englishName: "Chengdu",
        type: "城市",
        latitude: 30.5728,
        longitude: 104.0668,
        revealZoom: 1.38,
        summary: "以慢生活、茶馆、公园和街巷烟火气闻名，也是川西旅行的重要入口。",
        customs: ["盖碗茶与坝坝茶", "川剧变脸", "锦里、宽窄巷子的夜游"],
        foods: ["火锅", "担担面", "钟水饺"],
        bestSeason: "3-6月、9-11月",
        tags: ["美食", "巴蜀", "休闲"]
    },
    {
        id: "xian",
        name: "西安",
        englishName: "Xi'an",
        type: "城市",
        latitude: 34.3416,
        longitude: 108.9398,
        revealZoom: 1.42,
        summary: "十三朝古都，城墙、秦俑和坊巷小吃共同构成强烈的历史现场感。",
        customs: ["城墙骑行", "鼓乐与皮影戏", "回坊夜市"],
        foods: ["肉夹馍", "羊肉泡馍", "凉皮"],
        bestSeason: "4-5月、9-10月",
        tags: ["历史", "丝路", "小吃"]
    },
    {
        id: "tokyo",
        name: "东京",
        englishName: "Tokyo",
        type: "城市",
        latitude: 35.6762,
        longitude: 139.6503,
        revealZoom: 1.45,
        summary: "高密度都市秩序、街区文化和传统神社庭园在很短的距离内切换。",
        customs: ["赏樱与夏日祭", "神社参拜", "居酒屋下班文化"],
        foods: ["寿司", "拉面", "天妇罗"],
        bestSeason: "3-4月、10-11月",
        tags: ["都市", "东亚", "设计"]
    },
    {
        id: "paris",
        name: "巴黎",
        englishName: "Paris",
        type: "城市",
        latitude: 48.8566,
        longitude: 2.3522,
        revealZoom: 1.5,
        summary: "街角咖啡馆、博物馆和塞纳河岸塑造了浓厚的艺术与生活审美。",
        customs: ["露台咖啡", "博物馆日常", "街区市集"],
        foods: ["可颂", "法式洋葱汤", "马卡龙"],
        bestSeason: "4-6月、9-10月",
        tags: ["艺术", "欧洲", "浪漫"]
    },
    {
        id: "cairo",
        name: "开罗",
        englishName: "Cairo",
        type: "城市",
        latitude: 30.0444,
        longitude: 31.2357,
        revealZoom: 1.55,
        summary: "尼罗河、古埃及遗迹和阿拉伯老城共同构成跨越千年的城市层次。",
        customs: ["尼罗河夜游", "市集议价", "斋月灯饰与家庭聚餐"],
        foods: ["库莎丽", "烤鸽", "鹰嘴豆泥"],
        bestSeason: "10-4月",
        tags: ["古文明", "北非", "河流"]
    },
    {
        id: "nairobi",
        name: "内罗毕",
        englishName: "Nairobi",
        type: "城市",
        latitude: -1.2921,
        longitude: 36.8219,
        revealZoom: 1.58,
        summary: "城市边缘连接草原生态与东非创业气息，是进入肯尼亚自然保护区的门户。",
        customs: ["马赛集市手作", "周末草原观光", "咖啡庄园体验"],
        foods: ["Nyama Choma 烤肉", "Ugali 玉米糊", "肯尼亚咖啡"],
        bestSeason: "6-10月、1-2月",
        tags: ["草原", "东非", "自然"]
    },
    {
        id: "rio",
        name: "里约热内卢",
        englishName: "Rio de Janeiro",
        type: "城市",
        latitude: -22.9068,
        longitude: -43.1729,
        revealZoom: 1.55,
        summary: "山海城市、海滩生活和桑巴节奏让它拥有非常鲜明的热带公共生活。",
        customs: ["狂欢节桑巴巡游", "海滩足球", "周末街头音乐"],
        foods: ["Feijoada 黑豆炖肉", "巴西烤肉", "阿萨伊碗"],
        bestSeason: "5-9月",
        tags: ["海滨", "南美", "音乐"]
    },
    {
        id: "new-york",
        name: "纽约",
        englishName: "New York",
        type: "城市",
        latitude: 40.7128,
        longitude: -74.006,
        revealZoom: 1.45,
        summary: "移民文化、金融商业、剧场和街区美食组成高密度的全球城市切片。",
        customs: ["百老汇夜场", "街区跳蚤市场", "中央公园野餐"],
        foods: ["贝果", "纽约披萨", "芝士蛋糕"],
        bestSeason: "4-6月、9-11月",
        tags: ["都市", "移民", "艺术"]
    },
    {
        id: "mexico-city",
        name: "墨西哥城",
        englishName: "Mexico City",
        type: "城市",
        latitude: 19.4326,
        longitude: -99.1332,
        revealZoom: 1.5,
        summary: "高原巨城保留了阿兹特克遗迹、殖民建筑、壁画和活跃的街头饮食。",
        customs: ["亡灵节祭坛", "市集鲜花与手工艺", "摔角表演"],
        foods: ["Taco al Pastor", "玉米粽", "辣巧克力"],
        bestSeason: "3-5月、10-11月",
        tags: ["高原", "拉美", "市集"]
    },
    {
        id: "delhi",
        name: "德里",
        englishName: "Delhi",
        type: "城市",
        latitude: 28.6139,
        longitude: 77.209,
        revealZoom: 1.5,
        summary: "旧德里的巷道、市集香料和新德里的大道建筑呈现出多层印度城市风景。",
        customs: ["排灯节点灯", "香料市场漫游", "婚礼季街头乐队"],
        foods: ["黄油鸡", "Chaat 小吃", "香饭"],
        bestSeason: "10-3月",
        tags: ["南亚", "香料", "节庆"]
    },
    {
        id: "sydney",
        name: "悉尼",
        englishName: "Sydney",
        type: "城市",
        latitude: -33.8688,
        longitude: 151.2093,
        revealZoom: 1.48,
        summary: "海港、歌剧院、冲浪海滩和多元移民社区构成开放的滨海生活感。",
        customs: ["海港跨年烟花", "周末海滩烧烤", "露天市集"],
        foods: ["澳式肉派", "海鲜拼盘", "Flat White 咖啡"],
        bestSeason: "9-11月、3-5月",
        tags: ["海港", "南半球", "户外"]
    }
];

const LAND_SHAPES = [
    [[72, -168], [67, -150], [61, -140], [57, -129], [49, -124], [43, -123], [34, -118], [24, -111], [17, -99], [10, -85], [18, -78], [30, -81], [42, -69], [51, -58], [60, -64], [67, -86], [72, -111], [75, -140]],
    [[13, -81], [6, -79], [-1, -80], [-10, -76], [-20, -70], [-32, -72], [-44, -70], [-55, -67], [-53, -55], [-43, -49], [-31, -48], [-18, -39], [-6, -35], [4, -43], [10, -59]],
    [[72, -12], [66, 1], [58, 11], [51, 28], [44, 29], [38, 20], [36, 6], [43, -4], [52, -9], [61, -7]],
    [[36, -10], [33, 8], [28, 24], [19, 35], [8, 44], [-5, 39], [-17, 35], [-29, 27], [-35, 18], [-31, 8], [-18, 1], [-5, -8], [13, -17]],
    [[70, 34], [63, 58], [55, 83], [51, 112], [61, 140], [54, 161], [42, 146], [32, 122], [20, 108], [6, 103], [-2, 96], [8, 78], [20, 64], [28, 46], [42, 34], [56, 38]],
    [[31, 67], [24, 77], [10, 80], [7, 72], [20, 62]],
    [[12, 94], [2, 103], [-6, 115], [-8, 129], [5, 127], [17, 111]],
    [[-10, 112], [-21, 115], [-33, 126], [-39, 145], [-32, 154], [-18, 149], [-12, 134]],
    [[73, -45], [63, -37], [60, -22], [69, -17], [78, -34]],
    [[-63, -180], [-65, -100], [-64, 0], [-66, 90], [-63, 180], [-76, 180], [-78, 0], [-76, -180]]
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const toRad = (degrees) => degrees * Math.PI / 180;
const NOMINATIM_REVERSE_URL = "https://nominatim.openstreetmap.org/reverse";

Vue.createApp({
    data() {
        return {
            regions: [],
            countries: null,
            keyword: "",
            dataSource: "fallback",
            zoom: 1.18,
            labelThreshold: 1.45,
            mapThreshold: 2.25,
            rotation: { latitude: 19, longitude: 106 },
            viewport: { width: 900, height: 700 },
            selectedId: "beijing",
            hoverId: null,
            autoSpin: true,
            isDragging: false,
            lastPointer: null,
            resizeObserver: null,
            frameId: null,
            leafletMap: null,
            leafletMarker: null,
            leafletReady: false,
            tileLayer: null,
            tileErrors: 0,
            tileBlocked: false,
            tileProviderIndex: 0,
            tilesVisible: false,
            mapZoom: 4,
            mapCenter: { latitude: 39.9042, longitude: 116.4074 },
            currentArea: null,
            reverseTimer: null,
            syncingFromLeaflet: false,
            enteredFromRegion: false
        };
    },
    computed: {
        photoGlobeStyle() {
            const radius = this.globeRadius();
            const diameter = radius * 2;
            const centerX = this.viewport.width / 2;
            const centerY = this.viewport.height / 2 + 14;
            const x = centerX - radius;
            const y = centerY - radius;
            const backgroundX = `${50 - this.rotation.longitude / 360 * 100}%`;
            const backgroundY = `${50 - this.rotation.latitude / 180 * 55}%`;
            return {
                width: `${diameter}px`,
                height: `${diameter}px`,
                left: `${x}px`,
                top: `${y}px`,
                backgroundPosition: `${backgroundX} ${backgroundY}`
            };
        },
        currentAreaTitle() {
            if (this.currentArea && this.currentArea.title) {
                return this.currentArea.title;
            }
            if (this.selectedRegion) {
                return this.selectedRegion.name;
            }
            return "当前位置";
        },
        currentAreaSubtitle() {
            if (this.currentArea && this.currentArea.subtitle) {
                return this.currentArea.subtitle;
            }
            return this.mapZoom >= 16 ? "街区" : this.mapZoom >= 11 ? "城区" : "区域";
        },
        currentAreaSummary() {
            if (this.currentArea && this.currentArea.summary) {
                return this.currentArea.summary;
            }
            if (this.selectedRegion) {
                return this.selectedRegion.summary;
            }
            return "地图中心区域。拖动或缩放地图后会更新区域名称和坐标。";
        },
        currentAreaTags() {
            if (this.currentArea && this.currentArea.tags && this.currentArea.tags.length > 0) {
                return this.currentArea.tags;
            }
            if (this.selectedRegion) {
                return this.selectedRegion.tags;
            }
            return ["区域", "地图", "探索"];
        },
        localMapStyle() {
            const seed = Math.abs(this.hashCode(`${this.currentAreaTitle}-${this.mapCenter.latitude.toFixed(2)}-${this.mapCenter.longitude.toFixed(2)}`));
            const hue = 118 + (seed % 34);
            const localScale = clamp(1 + (this.mapZoom - 4) * 0.08, 1, 3.4);
            const gridSize = Math.max(14, 78 - Math.round((this.mapZoom - 4) * 4));
            return {
                "--local-map-scale": localScale,
                "--local-grid-size": `${gridSize}px`,
                background: `radial-gradient(circle at 24% 22%, rgba(255,255,255,.92), transparent 24%),
                    linear-gradient(135deg, hsl(${hue}, 28%, 90%), hsl(${hue + 14}, 30%, 83%) 48%, hsl(${hue - 18}, 24%, 86%))`
            };
        },
        localRoads() {
            const names = this.currentAreaTitle
                ? [`${this.currentAreaTitle} 主路`, "环线", "商业街", "滨水路", "支路"]
                : ["中轴路", "环城大道", "文化街", "河滨路", "市场支路"];
            return [
                { name: names[0], type: "major", style: { transform: "translate(-50%, -50%) rotate(-8deg)" } },
                { name: names[1], type: "major", style: { transform: "translate(-50%, -50%) rotate(38deg)", width: "68%" } },
                { name: names[2], type: "minor", style: { transform: "translate(-52%, -150%) rotate(8deg)", width: "58%" } },
                { name: names[3], type: "water", style: { transform: "translate(-46%, 160%) rotate(-20deg)", width: "82%" } },
                { name: names[4], type: "minor", style: { transform: "translate(-32%, 15%) rotate(82deg)", width: "46%" } },
                { name: "巷道 A", type: "lane", style: { transform: "translate(-62%, 70%) rotate(18deg)", width: "34%" } },
                { name: "巷道 B", type: "lane", style: { transform: "translate(-18%, -92%) rotate(64deg)", width: "36%" } },
                { name: "步行街", type: "lane", style: { transform: "translate(-76%, -38%) rotate(-48deg)", width: "30%" } }
            ];
        },
        localPlaces() {
            return [
                { name: `${this.currentAreaTitle} 中心`, kind: "culture", style: { left: "24%", top: "31%" } },
                { name: "地标", kind: "culture", style: { left: "58%", top: "27%" } },
                { name: "餐饮街区", kind: "food", style: { left: "63%", top: "58%" } },
                { name: "市场", kind: "food", style: { left: "28%", top: "64%" } },
                { name: "交通枢纽", kind: "transport", style: { left: "43%", top: "73%" } }
            ];
        },
        mapActive() {
            return this.zoom >= this.mapThreshold;
        },
        shouldRevealLabels() {
            return this.zoom >= this.labelThreshold;
        },
        filteredRegions() {
            const term = this.keyword.toLowerCase().trim();
            if (!term) {
                return this.regions;
            }

            return this.regions.filter((region) => {
                const haystack = [region.name, region.englishName, region.type, ...region.tags].join(" ").toLowerCase();
                return haystack.includes(term);
            });
        },
        selectedRegion() {
            return this.regions.find((region) => region.id === this.selectedId) || null;
        },
        activeRegion() {
            return this.selectedRegion || this.regions[0] || FALLBACK_REGIONS[0];
        },
        visibleRegions() {
            return this.filteredRegions
                .map((region) => ({ ...region, projection: this.project(region.latitude, region.longitude) }))
                .filter((region) => region.projection.visible && region.projection.depth > -0.18)
                .sort((a, b) => b.projection.depth - a.projection.depth);
        }
    },
    watch: {
        zoom(newValue, oldValue) {
            this.zoom = clamp(this.zoom, 1, 19);
            if (this.mapActive) {
                this.autoSpin = false;
                if (oldValue < this.mapThreshold && newValue >= this.mapThreshold && !this.enteredFromRegion) {
                    this.mapCenter = {
                        latitude: clamp(this.rotation.latitude, -85, 85),
                        longitude: this.rotation.longitude
                    };
                    this.currentArea = this.inferAreaName(this.mapCenter.latitude, this.mapCenter.longitude);
                }
                this.ensureLeafletMap();
                if (!this.syncingFromLeaflet) {
                    this.syncLeafletMap(false);
                }
            } else {
                this.enteredFromRegion = false;
                this.revealFocusedRegion();
            }
        },
        selectedId() {
            this.syncLeafletMap();
        },
        rotation: {
            deep: true,
            handler() {
                if (this.shouldRevealLabels && !this.mapActive) {
                    this.revealFocusedRegion();
                }
            }
        }
    },
    mounted() {
        this.regions = FALLBACK_REGIONS;
        this.loadRegions();
        this.loadWorldMap();
        this.resizeObserver = new ResizeObserver(this.resizeCanvas);
        this.resizeObserver.observe(this.$refs.stage);
        this.resizeCanvas();
        this.startRenderLoop();
    },
    beforeUnmount() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        cancelAnimationFrame(this.frameId);
        if (this.leafletMap) {
            this.leafletMap.remove();
        }
        if (this.reverseTimer) {
            clearTimeout(this.reverseTimer);
        }
    },
    methods: {
        async loadRegions() {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error(`API returned ${response.status}`);
                }
                this.regions = await response.json();
                this.dataSource = "backend";
            } catch (error) {
                this.dataSource = "fallback";
            }
        },
        async loadWorldMap() {
            if (!window.d3 || !window.topojson) {
                return;
            }

            try {
                const topology = await d3.json(WORLD_ATLAS_URL);
                this.countries = topojson.feature(topology, topology.objects.countries);
            } catch (error) {
                this.countries = null;
            }
        },
        ensureLeafletMap() {
            if (this.leafletReady || !this.$refs.leafletMap) {
                return;
            }

            if (!window.L) {
                this.tileBlocked = true;
                return;
            }

            this.leafletMap = L.map(this.$refs.leafletMap, {
                zoomControl: true,
                attributionControl: true,
                scrollWheelZoom: true,
                zoomAnimation: true,
                fadeAnimation: false,
                markerZoomAnimation: false,
                worldCopyJump: true
            });
            this.leafletMap.on("zoomend", this.handleMapMoved);
            this.leafletMap.on("moveend", this.handleMapMoved);
            this.addTileLayer();
            this.leafletReady = true;
            this.syncLeafletMap(true);
        },
        addTileLayer() {
            if (!window.L || !this.leafletMap) {
                this.tileBlocked = true;
                return;
            }

            if (this.tileLayer) {
                this.leafletMap.removeLayer(this.tileLayer);
            }

            const provider = TILE_PROVIDERS[this.tileProviderIndex] || TILE_PROVIDERS[0];
            this.tileErrors = 0;
            this.tileBlocked = false;
            this.tilesVisible = false;
            this.tileLayer = L.tileLayer(provider.url, {
                ...provider.options,
                errorTileUrl: "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
            })
                .on("tileload", () => {
                    this.tileErrors = 0;
                    this.tileBlocked = false;
                    this.tilesVisible = true;
                })
                .on("tileerror", () => {
                    this.tileErrors += 1;
                    if (this.tileErrors >= 2) {
                        if (this.tileProviderIndex < TILE_PROVIDERS.length - 1) {
                            this.tileProviderIndex += 1;
                            this.addTileLayer();
                            this.syncLeafletMap();
                        } else {
                            this.tileBlocked = true;
                        }
                    }
                })
                .addTo(this.leafletMap);
        },
        syncLeafletMap(forceCenter = false) {
            if (!this.mapActive || !this.leafletReady) {
                return;
            }

            const mapZoom = this.toLeafletZoom(this.zoom);
            const latLng = forceCenter && this.selectedRegion
                ? [this.selectedRegion.latitude, this.selectedRegion.longitude]
                : [this.mapCenter.latitude, this.mapCenter.longitude];
            this.$nextTick(() => {
                this.leafletMap.invalidateSize();
                this.leafletMap.setView(latLng, mapZoom, { animate: false });
                this.handleMapMoved();
            });
        },
        setLeafletZoom(value) {
            if (!this.leafletReady || !this.leafletMap) {
                return;
            }
            const targetZoom = this.toLeafletZoom(value);
            if (this.leafletMap.getZoom() !== targetZoom) {
                this.leafletMap.setZoom(targetZoom, { animate: true });
            }
        },
        handleMapMoved() {
            if (!this.leafletReady || !this.leafletMap) {
                return;
            }
            const center = this.leafletMap.getCenter();
            const zoom = this.leafletMap.getZoom();
            this.mapCenter = { latitude: center.lat, longitude: center.lng };
            this.mapZoom = zoom;
            this.syncingFromLeaflet = true;
            this.zoom = clamp(zoom, 1, 19);
            this.$nextTick(() => {
                this.syncingFromLeaflet = false;
            });
            if (zoom < this.mapThreshold) {
                return;
            }
            this.updateNearestRegion(center.lat, center.lng);
            this.scheduleReverseGeocode();
        },
        toLeafletZoom(value) {
            return Math.round(clamp(value, 3, 19));
        },
        applySearch() {
            const term = this.keyword.toLowerCase().trim();
            const exact = this.regions.find((region) => {
                return region.name.toLowerCase() === term
                    || region.englishName.toLowerCase() === term
                    || region.tags.some((tag) => tag.toLowerCase() === term);
            });
            const target = exact || this.filteredRegions[0];

            if (target) {
                this.selectedId = target.id;
                this.flyTo(target, true);
                this.$nextTick(() => {
                    this.ensureLeafletMap();
                    this.syncLeafletMap();
                });
            }
        },
        selectRegion(id) {
            this.selectedId = id;
            this.autoSpin = false;
            const region = this.regions.find((item) => item.id === id);
            if (region) {
                this.flyTo(region, false);
            }
        },
        selectAndFly(region) {
            this.selectedId = region.id;
            this.flyTo(region, true);
        },
        flyTo(region, enterMap = false) {
            this.autoSpin = false;
            this.rotation.longitude = region.longitude;
            this.rotation.latitude = clamp(region.latitude, -58, 58);
            if (enterMap) {
                this.enteredFromRegion = true;
                this.mapCenter = { latitude: region.latitude, longitude: region.longitude };
                this.currentArea = this.areaFromRegion(region);
                this.zoom = Math.max(this.zoom, 10);
            } else {
                this.zoom = Math.max(this.zoom, region.revealZoom, this.labelThreshold + 0.08);
            }
            if (enterMap) {
                this.$nextTick(() => {
                    this.ensureLeafletMap();
                    this.syncLeafletMap(true);
                });
            }
        },
        revealFocusedRegion() {
            if (!this.shouldRevealLabels || this.visibleRegions.length === 0) {
                return;
            }

            const centerX = this.viewport.width / 2;
            const centerY = this.viewport.height / 2;
            const nearest = [...this.visibleRegions].sort((a, b) => {
                const scoreA = Math.hypot(a.projection.x - centerX, a.projection.y - centerY) - a.projection.depth * 40;
                const scoreB = Math.hypot(b.projection.x - centerX, b.projection.y - centerY) - b.projection.depth * 40;
                return scoreA - scoreB;
            })[0];

            if (nearest) {
                this.selectedId = nearest.id;
            }
        },
        zoomIn() {
            this.zoom = clamp(this.zoom + (this.mapActive ? 1 : 0.2), 1, 19);
            this.afterZoomChange();
        },
        zoomOut() {
            this.zoom = clamp(this.zoom - (this.mapActive ? 1 : 0.2), 1, 19);
        },
        afterZoomChange() {
            if (this.mapActive) {
                this.ensureLeafletMap();
                this.setLeafletZoom(this.zoom);
            } else if (this.shouldRevealLabels) {
                this.revealFocusedRegion();
            }
        },
        resetView() {
            this.zoom = 1.18;
            this.rotation = { latitude: 19, longitude: 106 };
            this.selectedId = "beijing";
            this.autoSpin = true;
            this.enteredFromRegion = false;
        },
        wheelZoom(event) {
            if (this.mapActive && event.target.closest(".leaflet-map")) {
                return;
            }
            if (event.cancelable) {
                event.preventDefault();
            }
            const delta = -event.deltaY * (this.mapActive ? 0.006 : 0.0015);
            this.zoom = clamp(this.zoom + delta, 1, 19);
            this.afterZoomChange();
        },
        beginDrag(event) {
            if (this.mapActive) {
                return;
            }

            this.isDragging = true;
            this.autoSpin = false;
            this.lastPointer = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
        },
        dragGlobe(event) {
            if (!this.isDragging || !this.lastPointer || this.mapActive) {
                return;
            }

            const dx = event.clientX - this.lastPointer.x;
            const dy = event.clientY - this.lastPointer.y;
            this.rotation.longitude = this.normalizeLongitude(this.rotation.longitude - dx / (3.1 * this.zoom));
            this.rotation.latitude = clamp(this.rotation.latitude + dy / (3.1 * this.zoom), -68, 68);
            this.lastPointer = { x: event.clientX, y: event.clientY };
        },
        endDrag(event) {
            if (this.isDragging && event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            this.isDragging = false;
            this.lastPointer = null;
        },
        markerStyle(region) {
            const projection = region.projection;
            const scale = clamp(0.74 + projection.depth * 0.32 + (this.zoom - 1) * 0.1, 0.72, 1.22);
            const opacity = clamp(0.45 + projection.depth * 0.5, 0.38, 1);
            return {
                left: `${projection.x}px`,
                top: `${projection.y}px`,
                opacity,
                transform: `translate(-50%, -50%) scale(${scale})`,
                zIndex: Math.round(100 + projection.depth * 100)
            };
        },
        formatCoordinate(latitude, longitude) {
            if (typeof latitude !== "number" || typeof longitude !== "number") {
                return "";
            }
            const latSuffix = latitude >= 0 ? "N" : "S";
            const lngSuffix = longitude >= 0 ? "E" : "W";
            return `${Math.abs(latitude).toFixed(1)}°${latSuffix}, ${Math.abs(longitude).toFixed(1)}°${lngSuffix}`;
        },
        areaFromRegion(region) {
            return {
                title: region.name,
                subtitle: region.englishName,
                summary: region.summary,
                tags: [...region.tags, ...region.foods.slice(0, 2)]
            };
        },
        updateNearestRegion(latitude, longitude) {
            const nearest = this.regions
                .map((region) => ({
                    region,
                    distance: this.distanceKm(latitude, longitude, region.latitude, region.longitude)
                }))
                .sort((a, b) => a.distance - b.distance)[0];

            const radius = this.mapZoom >= 13 ? 35 : this.mapZoom >= 9 ? 150 : 700;
            if (nearest && nearest.distance <= radius) {
                this.selectedId = nearest.region.id;
                if (!this.currentArea || nearest.distance < 8) {
                    this.currentArea = this.areaFromRegion(nearest.region);
                }
            }
        },
        scheduleReverseGeocode() {
            if (this.reverseTimer) {
                clearTimeout(this.reverseTimer);
            }

            this.reverseTimer = setTimeout(() => {
                this.reverseGeocodeCenter();
            }, 450);
        },
        async reverseGeocodeCenter() {
            const { latitude, longitude } = this.mapCenter;
            const fallback = this.inferAreaName(latitude, longitude);
            this.currentArea = fallback;

            try {
                const url = new URL(NOMINATIM_REVERSE_URL);
                url.searchParams.set("format", "jsonv2");
                url.searchParams.set("lat", String(latitude));
                url.searchParams.set("lon", String(longitude));
                url.searchParams.set("zoom", String(this.reverseZoomLevel()));
                url.searchParams.set("accept-language", "zh-CN,zh,en");

                const response = await fetch(url.toString());
                if (!response.ok) {
                    return;
                }

                const payload = await response.json();
                const address = payload.address || {};
                const title = address.neighbourhood
                    || address.suburb
                    || address.city_district
                    || address.city
                    || address.town
                    || address.village
                    || address.county
                    || address.state
                    || address.country
                    || payload.name
                    || fallback.title;
                const subtitle = [
                    address.city || address.town || address.village || address.county,
                    address.state,
                    address.country
                ].filter(Boolean).filter((value, index, array) => array.indexOf(value) === index).join(" · ");

                this.currentArea = {
                    title,
                    subtitle: subtitle || fallback.subtitle,
                    summary: payload.display_name || fallback.summary,
                    tags: this.areaTagsFromAddress(address)
                };
            } catch (error) {
                this.currentArea = fallback;
            }
        },
        reverseZoomLevel() {
            if (this.mapZoom >= 17) {
                return 18;
            }
            if (this.mapZoom >= 13) {
                return 14;
            }
            if (this.mapZoom >= 9) {
                return 10;
            }
            return 6;
        },
        inferAreaName(latitude, longitude) {
            const nearest = this.regions
                .map((region) => ({
                    region,
                    distance: this.distanceKm(latitude, longitude, region.latitude, region.longitude)
                }))
                .sort((a, b) => a.distance - b.distance)[0];
            const coordinate = this.formatCoordinate(latitude, longitude);
            const title = nearest && nearest.distance < 500
                ? `${nearest.region.name}周边`
                : this.coordinateAreaName(latitude, longitude);
            const subtitle = this.mapZoom >= 16 ? "街区" : this.mapZoom >= 11 ? "城区" : "区域";

            return {
                title,
                subtitle,
                summary: coordinate,
                tags: nearest && nearest.distance < 500 ? nearest.region.tags : ["区域", "地图", coordinate]
            };
        },
        coordinateAreaName(latitude, longitude) {
            const northSouth = latitude >= 0 ? "北半球" : "南半球";
            const eastWest = longitude >= 0 ? "东经区域" : "西经区域";
            return `${northSouth} · ${eastWest}`;
        },
        areaTagsFromAddress(address) {
            return [
                address.road,
                address.neighbourhood || address.suburb,
                address.city || address.town || address.village,
                address.state,
                address.country
            ].filter(Boolean).slice(0, 5);
        },
        distanceKm(latA, lonA, latB, lonB) {
            const earthRadiusKm = 6371;
            const dLat = toRad(latB - latA);
            const dLon = toRad(lonB - lonA);
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(toRad(latA)) * Math.cos(toRad(latB))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
            return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        },
        resizeCanvas() {
            const stage = this.$refs.stage;
            const canvas = this.$refs.globeCanvas;
            if (!stage || !canvas) {
                return;
            }

            const rect = stage.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            this.viewport.width = rect.width;
            this.viewport.height = rect.height;
            canvas.width = Math.floor(rect.width * dpr);
            canvas.height = Math.floor(rect.height * dpr);
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;
            const context = canvas.getContext("2d");
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            this.drawGlobe();
            this.syncLeafletMap();
        },
        startRenderLoop() {
            const tick = () => {
                if (this.autoSpin && !this.isDragging && !this.mapActive) {
                    this.rotation.longitude = this.normalizeLongitude(this.rotation.longitude + 0.035);
                }
                this.drawGlobe();
                this.frameId = requestAnimationFrame(tick);
            };
            tick();
        },
        drawGlobe() {
            const canvas = this.$refs.globeCanvas;
            if (!canvas) {
                return;
            }

            const ctx = canvas.getContext("2d");
            const { width, height } = this.viewport;
            const radius = this.globeRadius();
            const centerX = width / 2;
            const centerY = height / 2 + 14;

            ctx.clearRect(0, 0, width, height);
            this.drawBackdrop(ctx, width, height);

            ctx.save();
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.clip();
            this.drawOcean(ctx, centerX, centerY, radius);
            this.drawGrid(ctx, centerX, centerY, radius);
            this.drawLand(ctx, centerX, centerY, radius);
            this.drawClouds(ctx, centerX, centerY, radius);
            this.drawAtmosphere(ctx, centerX, centerY, radius);
            ctx.restore();

            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
            ctx.lineWidth = 2;
            ctx.stroke();
        },
        drawBackdrop(ctx, width, height) {
            const gradient = ctx.createRadialGradient(width * 0.45, height * 0.38, 40, width * 0.5, height * 0.5, Math.max(width, height));
            gradient.addColorStop(0, "#172225");
            gradient.addColorStop(0.55, "#101719");
            gradient.addColorStop(1, "#070b0d");
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            ctx.save();
            ctx.globalAlpha = 0.35;
            ctx.fillStyle = "#ffffff";
            for (let i = 0; i < 90; i++) {
                const x = (Math.sin(i * 97.13) * 0.5 + 0.5) * width;
                const y = (Math.sin(i * 43.71 + 2) * 0.5 + 0.5) * height;
                const size = (i % 7 === 0) ? 1.6 : 0.8;
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        },
        drawOcean(ctx, centerX, centerY, radius) {
            const ocean = ctx.createRadialGradient(centerX - radius * 0.35, centerY - radius * 0.35, radius * 0.1, centerX, centerY, radius);
            ocean.addColorStop(0, "#1b657d");
            ocean.addColorStop(0.48, "#0c4357");
            ocean.addColorStop(1, "#031f2d");
            ctx.fillStyle = ocean;
            ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

            ctx.save();
            ctx.globalAlpha = 0.12;
            ctx.strokeStyle = "#7ea8b7";
            ctx.lineWidth = 1;
            for (let i = 0; i < 34; i++) {
                const y = centerY - radius + (i / 33) * radius * 2;
                const wave = Math.sin(i * 1.7 + this.rotation.longitude * 0.02) * radius * 0.08;
                ctx.beginPath();
                ctx.moveTo(centerX - radius, y);
                ctx.bezierCurveTo(centerX - radius * 0.45, y + wave, centerX + radius * 0.45, y - wave, centerX + radius, y);
                ctx.stroke();
            }
            ctx.restore();
        },
        drawGrid(ctx, centerX, centerY, radius) {
            if (window.d3) {
                const projection = this.d3Projection(centerX, centerY, radius);
                const path = d3.geoPath(projection, ctx);
                ctx.save();
                ctx.beginPath();
                path(d3.geoGraticule10());
                ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
                ctx.lineWidth = 0.8;
                ctx.stroke();
                ctx.restore();
                return;
            }

            ctx.save();
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
            for (let lat = -60; lat <= 60; lat += 20) {
                this.drawProjectedLine(ctx, Array.from({ length: 145 }, (_, index) => [lat, -180 + index * 2.5]));
            }
            for (let lng = -180; lng < 180; lng += 20) {
                this.drawProjectedLine(ctx, Array.from({ length: 73 }, (_, index) => [-90 + index * 2.5, lng]));
            }
            ctx.restore();
        },
        drawLand(ctx, centerX, centerY, radius) {
            if (window.d3 && this.countries) {
                const projection = this.d3Projection(centerX, centerY, radius);
                const path = d3.geoPath(projection, ctx);
                ctx.save();
                ctx.beginPath();
                path(this.countries);
                const landGradient = ctx.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
                landGradient.addColorStop(0, "#8d8a5f");
                landGradient.addColorStop(0.45, "#4f7a4e");
                landGradient.addColorStop(1, "#2f5136");
                ctx.fillStyle = landGradient;
                ctx.fill();
                ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
                ctx.lineWidth = 0.7;
                ctx.stroke();
                ctx.restore();
                return;
            }

            ctx.save();
            for (const shape of LAND_SHAPES) {
                const projected = shape.map(([lat, lng]) => this.project(lat, lng)).filter((point) => point.visible);
                if (projected.length < 3) {
                    continue;
                }
                ctx.beginPath();
                projected.forEach((point, index) => index === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y));
                ctx.closePath();
                const landGradient = ctx.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
                landGradient.addColorStop(0, "#8d8a5f");
                landGradient.addColorStop(1, "#2f5136");
                ctx.fillStyle = landGradient;
                ctx.fill();
                ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
                ctx.stroke();
            }
            ctx.restore();
        },
        drawProjectedLine(ctx, coordinates) {
            let drawing = false;
            coordinates.forEach(([lat, lng]) => {
                const point = this.project(lat, lng);
                if (!point.visible) {
                    drawing = false;
                    return;
                }
                if (!drawing) {
                    ctx.beginPath();
                    ctx.moveTo(point.x, point.y);
                    drawing = true;
                } else {
                    ctx.lineTo(point.x, point.y);
                }
                ctx.stroke();
            });
        },
        drawClouds(ctx, centerX, centerY, radius) {
            ctx.save();
            ctx.globalAlpha = 0.24;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
            ctx.lineWidth = Math.max(1, radius * 0.018);
            const bands = [
                { lat: 44, offset: 0, width: 0.52 },
                { lat: 18, offset: 80, width: 0.38 },
                { lat: -8, offset: -60, width: 0.46 },
                { lat: -36, offset: 130, width: 0.34 }
            ];
            bands.forEach((band) => {
                const points = [];
                for (let i = 0; i <= 100; i++) {
                    const lng = -180 + i * 3.6 + band.offset + this.rotation.longitude * 0.35;
                    const lat = band.lat + Math.sin(i * 0.28) * 5;
                    const projected = this.project(lat, this.normalizeLongitude(lng));
                    if (projected.visible) {
                        points.push(projected);
                    } else if (points.length > 2) {
                        this.strokeCloudBand(ctx, points, band.width);
                        points.length = 0;
                    }
                }
                if (points.length > 2) {
                    this.strokeCloudBand(ctx, points, band.width);
                }
            });
            ctx.restore();
        },
        strokeCloudBand(ctx, points, widthFactor) {
            const lineWidth = ctx.lineWidth;
            ctx.beginPath();
            points.forEach((point, index) => {
                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
            });
            ctx.lineWidth = lineWidth * widthFactor;
            ctx.stroke();
            ctx.lineWidth = lineWidth;
        },
        drawAtmosphere(ctx, centerX, centerY, radius) {
            const shade = ctx.createRadialGradient(centerX - radius * 0.36, centerY - radius * 0.38, radius * 0.2, centerX + radius * 0.1, centerY + radius * 0.1, radius);
            shade.addColorStop(0, "rgba(255, 255, 255, 0.18)");
            shade.addColorStop(0.62, "rgba(255, 255, 255, 0)");
            shade.addColorStop(1, "rgba(13, 51, 57, 0.34)");
            ctx.fillStyle = shade;
            ctx.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
        },
        d3Projection(centerX, centerY, radius) {
            return d3.geoOrthographic()
                .translate([centerX, centerY])
                .scale(radius)
                .rotate([-this.rotation.longitude, -this.rotation.latitude])
                .clipAngle(90);
        },
        project(latitude, longitude) {
            const radius = this.globeRadius();
            const centerX = this.viewport.width / 2;
            const centerY = this.viewport.height / 2 + 14;
            const lat = toRad(latitude);
            const lngDelta = toRad(longitude - this.rotation.longitude);
            const centerLat = toRad(this.rotation.latitude);
            const cosLat = Math.cos(lat);
            const sinLat = Math.sin(lat);
            const cosCenterLat = Math.cos(centerLat);
            const sinCenterLat = Math.sin(centerLat);
            const cosDelta = Math.cos(lngDelta);
            return {
                x: centerX + radius * cosLat * Math.sin(lngDelta),
                y: centerY - radius * (cosCenterLat * sinLat - sinCenterLat * cosLat * cosDelta),
                depth: sinCenterLat * sinLat + cosCenterLat * cosLat * cosDelta,
                visible: sinCenterLat * sinLat + cosCenterLat * cosLat * cosDelta > -0.08
            };
        },
        globeRadius() {
            const base = Math.min(this.viewport.width, this.viewport.height) * 0.37;
            const visualZoom = Math.min(this.zoom, this.mapThreshold);
            return base * visualZoom;
        },
        normalizeLongitude(longitude) {
            if (longitude > 180) {
                return longitude - 360;
            }
            if (longitude < -180) {
                return longitude + 360;
            }
            return longitude;
        },
        hashCode(value) {
            return String(value).split("").reduce((hash, char) => {
                return ((hash << 5) - hash + char.charCodeAt(0)) | 0;
            }, 0);
        }
    }
}).mount("#app");
