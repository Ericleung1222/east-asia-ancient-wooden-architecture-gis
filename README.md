# 東亞古代木建築GIS資料庫

一個互動式 GIS 地圖與資料庫瀏覽器，收錄以東亞為主的古代建築紀錄，並兼收其他地區的對照案例。現時資料共 **6,001 條**（V1.01，2026-12-29 版），其中 4,211 條附有經緯度，可在地圖上定位；有紀年的紀錄年份範圍由公元前 2648 年至公元 1915 年。

## 直接開啟

- **▶ 線上 GIS：** https://ericleung1222.github.io/east-asia-ancient-wooden-architecture-gis/
- **▶ 離線版（手機／平板）：** https://ericleung1222.github.io/east-asia-ancient-wooden-architecture-gis/offline.html
  - 與線上版相同介面，資料內置（中國／日本／韓國／朝鮮／越南 5,244 條）。第一次開啟後按頂欄「⬇ 離線衛星圖」下載衛星圖磚到裝置（約 100–140MB），之後沒有網絡也可使用；可用瀏覽器「加到主畫面」當 app 開。

## 功能

### Explorer（地圖模式）

- **底圖切換**：OpenStreetMap / Google Satellite 衛星圖。
- **世紀著色**：標記按建築世紀（以 0.5 世紀為一檔）著色，附圖例；黑色代表無世紀資料。
- **建築名稱標籤**：可開關地圖上的建築名稱顯示。
- **結果連動**：篩選結果即時反映在地圖上，可逐條或全部顯示／隱藏標記；在結果卡按「Zoom on GIS」可直接定位到該建築。

### 篩選（Filters）

- **全文搜尋**：搜尋紀錄所有欄位。
- **位置**：板塊（Main Regions）、國家、區域。
- **年代**：世紀範圍、公元年份範圍、政權（多選）、時代文字搜尋。
- **功能**：功能大類、細分功能、建築角色（均可多選）、宗教文字搜尋。
- **建築類型**：類型大項、類型細分、屋頂類型（均可多選）。
- **材料與結構**：主要材料、結構（均可多選）、規模。
- **尺寸範圍**：出檐數、開間數、樓層數、出跳、長、高，均可設上下限。

### 結果詳情

每條紀錄的詳情分為六部分：

- **LOCATION**：板塊、國家、區域、地址
- **DATING**：世紀（半）、公元年份、年代論證、政權、時代
- **FUNCTION**：功能大類、細分功能、建築角色、宗教、規模
- **ARCHITECTURE**：類型大項、類型細分、屋頂類型、材料、結構
- **DIMENSIONS**：樓層、開間、出檐、出跳、長、高
- **EXISTING**：現存建築狀態、現存備註

### Database（資料庫模式）

- 表格形式瀏覽全部紀錄，可搜尋所有欄位，並沿用 Explorer 的篩選條件；附分頁瀏覽。

### 其他

- 深色模式（Dark）切換。
- 純靜態網站，無需後端或建置步驟。

## 檔案

| 檔案 | 說明 |
| --- | --- |
| `index.html` | GIS 與資料庫介面（單一檔案，Leaflet 由 CDN 載入） |
| `data.json` | 全部建築紀錄，介面啟動時載入 |
| `offline.html` | 離線版（手機用，內置中國／日本／韓國／朝鮮／越南資料） |
| `sw.js`、`manifest.webmanifest`、`icon-512.png` | 離線版的 service worker 與安裝設定 |
| `README.md` | 本說明文件 |

## 離線版（手機）

開啟 `offline.html`，第一次連 Wi-Fi 按「篩選」內的「下載離線衛星圖」，會把 Sentinel-2 cloudless 衛星圖磚（中國／日本／韓國／朝鮮／越南範圍，zoom 4–8 全覆蓋、zoom 9–12 建築所在圖磚，共約 8,090 張、約 100–140MB）下載到手機儲存。之後沒有網絡也可開啟使用，並可用瀏覽器「加到主畫面」當 app 開。衛星圖來源：Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024)。

## 資料結構

`data.json` 為紀錄陣列，每條紀錄包含：

- **頂層欄位**（介面直接使用）：`id`、`name`、`plate`、`country`、`region`、`function_main`、`site_function`、`sf_level`、`building_role`、`scale`、`type_main`、`type_sub`、`style`、`form`、`eaves`、`roof_type`、`plan`、`bays`、`floors`、`material`、`structure`、`structure2`、`bracket_grade`、`bracket_projection`、`religion`、`century`、`year`、`regime`、`era`、`condition`、`start_year`、`address`、`lon`、`lat`、`note_existing`。
- **`raw`**：原始資料表全部 59 欄（中文欄名），包括尺寸、斗拱、地址分拆（A1／A2／A3）、經緯度及資料來源等。年代斷定相關資訊統一使用 **「年代論證」** 一欄，介面與資料一致，不再使用舊欄名。

部分紀錄未有經緯度或年份等欄位，該等紀錄仍可在資料庫模式及結果列表中查閱，只是不會出現在地圖上，或以黑色標記表示無世紀資料。

## 本地運行

介面以 `fetch` 載入 `data.json`，需經 HTTP 伺服器開啟，不能直接以 `file://` 打開：

```bash
python3 -m http.server 8000
# 然後開啟 http://localhost:8000/
```

## 更新資料

資料源自 BUILDING Excel 資料表。更新流程：

1. 由新版 Excel 重新產生 `data.json`（頂層欄位與 `raw` 欄位保持上述結構，年代欄統一為「年代論證」）。
2. 上傳前先做欄名檢查，確認 `index.html` 引用的 raw 欄在新 `data.json` 中全部存在，避免欄名改動令畫面欄位變空。
3. 將新 `data.json` 上傳覆蓋，commit message 用「補充資料」。

## 技術

- [Leaflet](https://leafletjs.com/) 1.9.4（CDN）
- OpenStreetMap 圖磚、Google Satellite 圖磚
- GitHub Pages 靜態部署
