# Atlas Lens 地球仪 Demo

这是一个小型全栈演示项目：后端使用 Spring Boot 提供地区文化数据 API，前端使用 Vue + Canvas + D3 绘制真实大陆轮廓地球仪。当地球仪放大到一定程度后，地区名称会显现；继续放大则切换到 Leaflet + OpenStreetMap 的真实地图瓦片，可以看到道路、街区和地点地图，再展示风土人情、美食、推荐季节等信息。

## 项目结构

```text
.
├── backend/   # Spring Boot REST API
└── frontend/  # Vue + Canvas 静态前端
```

## 运行后端

```bash
cd backend
mvn spring-boot:run
```

后端启动后也会托管前端页面，可以访问：

```text
http://localhost:8080/
```

接口：

- `GET http://localhost:8080/api/regions`：地区列表，支持 `keyword`
- `GET http://localhost:8080/api/regions/{id}`：地区详情
- `GET http://localhost:8080/api/regions/near?latitude=39.9&longitude=116.4&zoom=1.8`：按经纬度查附近地区

## 运行前端

直接用浏览器打开：

```text
frontend/index.html
```

前端会优先请求同源 `/api/regions`；如果是直接打开 HTML 文件，则请求 `http://localhost:8080/api/regions`。如果后端没有启动，会自动使用内置演示数据，地球仪仍然可以旋转、缩放、点击查看详情。

> 前端通过 CDN 加载 Vue 3、D3、Leaflet 和地图瓦片，不需要执行 `npm install`。如果完全离线，前端仍有增强版大陆轮廓、海洋光照、云层和本地矢量街区图兜底；如果浏览器拦截某个地图瓦片源，会自动切换备用源，最后保留本地地点地图，不会显示 broken/blocked 方块。

## 交互说明

- 拖拽地球仪：旋转视角
- 鼠标滚轮或底部滑杆：放大/缩小
- 放大到约 `1.45x`：显示地区名称
- 放大到约 `2.25x`：进入地点地图视图
- 继续放大到 `22x`：从城市级一路进入街道/建筑级视图
- 搜索框输入城市名或英文名并回车：自动定位到该地点，并进入地点地图
- 点击地区标记或右侧索引：自动定位到该地点，并查看风土人情、美食、推荐季节
