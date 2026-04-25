package com.example.globedemo.region;

import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RegionService {

    private final List<RegionInfo> regions = Collections.unmodifiableList(Arrays.asList(
            new RegionInfo(
                    "beijing",
                    "北京",
                    "Beijing",
                    "城市",
                    39.9042,
                    116.4074,
                    1.34,
                    "古都轴线、胡同生活和现代城市节奏并置，适合展示历史文化与当代生活的交汇。",
                    Arrays.asList("春节逛庙会、看灯彩", "茶馆聊天与胡同漫步", "京剧、相声等传统演出"),
                    Arrays.asList("北京烤鸭", "炸酱面", "豆汁焦圈"),
                    "9-10月",
                    Arrays.asList("历史", "都城", "北方")
            ),
            new RegionInfo(
                    "chengdu",
                    "成都",
                    "Chengdu",
                    "城市",
                    30.5728,
                    104.0668,
                    1.38,
                    "以慢生活、茶馆、公园和街巷烟火气闻名，也是川西旅行的重要入口。",
                    Arrays.asList("盖碗茶与坝坝茶", "川剧变脸", "锦里、宽窄巷子的夜游"),
                    Arrays.asList("火锅", "担担面", "钟水饺"),
                    "3-6月、9-11月",
                    Arrays.asList("美食", "巴蜀", "休闲")
            ),
            new RegionInfo(
                    "xian",
                    "西安",
                    "Xi'an",
                    "城市",
                    34.3416,
                    108.9398,
                    1.42,
                    "十三朝古都，城墙、秦俑和坊巷小吃共同构成强烈的历史现场感。",
                    Arrays.asList("城墙骑行", "鼓乐与皮影戏", "回坊夜市"),
                    Arrays.asList("肉夹馍", "羊肉泡馍", "凉皮"),
                    "4-5月、9-10月",
                    Arrays.asList("历史", "丝路", "小吃")
            ),
            new RegionInfo(
                    "tokyo",
                    "东京",
                    "Tokyo",
                    "城市",
                    35.6762,
                    139.6503,
                    1.45,
                    "高密度都市秩序、街区文化和传统神社庭园在很短的距离内切换。",
                    Arrays.asList("赏樱与夏日祭", "神社参拜", "居酒屋下班文化"),
                    Arrays.asList("寿司", "拉面", "天妇罗"),
                    "3-4月、10-11月",
                    Arrays.asList("都市", "东亚", "设计")
            ),
            new RegionInfo(
                    "paris",
                    "巴黎",
                    "Paris",
                    "城市",
                    48.8566,
                    2.3522,
                    1.5,
                    "街角咖啡馆、博物馆和塞纳河岸塑造了浓厚的艺术与生活审美。",
                    Arrays.asList("露台咖啡", "博物馆日常", "街区市集"),
                    Arrays.asList("可颂", "法式洋葱汤", "马卡龙"),
                    "4-6月、9-10月",
                    Arrays.asList("艺术", "欧洲", "浪漫")
            ),
            new RegionInfo(
                    "cairo",
                    "开罗",
                    "Cairo",
                    "城市",
                    30.0444,
                    31.2357,
                    1.55,
                    "尼罗河、古埃及遗迹和阿拉伯老城共同构成跨越千年的城市层次。",
                    Arrays.asList("尼罗河夜游", "市集议价", "斋月灯饰与家庭聚餐"),
                    Arrays.asList("库莎丽", "烤鸽", "鹰嘴豆泥"),
                    "10-4月",
                    Arrays.asList("古文明", "北非", "河流")
            ),
            new RegionInfo(
                    "nairobi",
                    "内罗毕",
                    "Nairobi",
                    "城市",
                    -1.2921,
                    36.8219,
                    1.58,
                    "城市边缘连接草原生态与东非创业气息，是进入肯尼亚自然保护区的门户。",
                    Arrays.asList("马赛集市手作", "周末草原观光", "咖啡庄园体验"),
                    Arrays.asList("Nyama Choma 烤肉", "Ugali 玉米糊", "肯尼亚咖啡"),
                    "6-10月、1-2月",
                    Arrays.asList("草原", "东非", "自然")
            ),
            new RegionInfo(
                    "rio",
                    "里约热内卢",
                    "Rio de Janeiro",
                    "城市",
                    -22.9068,
                    -43.1729,
                    1.55,
                    "山海城市、海滩生活和桑巴节奏让它拥有非常鲜明的热带公共生活。",
                    Arrays.asList("狂欢节桑巴巡游", "海滩足球", "周末街头音乐"),
                    Arrays.asList("Feijoada 黑豆炖肉", "巴西烤肉", "阿萨伊碗"),
                    "5-9月",
                    Arrays.asList("海滨", "南美", "音乐")
            ),
            new RegionInfo(
                    "new-york",
                    "纽约",
                    "New York",
                    "城市",
                    40.7128,
                    -74.0060,
                    1.45,
                    "移民文化、金融商业、剧场和街区美食组成高密度的全球城市切片。",
                    Arrays.asList("百老汇夜场", "街区跳蚤市场", "中央公园野餐"),
                    Arrays.asList("贝果", "纽约披萨", "芝士蛋糕"),
                    "4-6月、9-11月",
                    Arrays.asList("都市", "移民", "艺术")
            ),
            new RegionInfo(
                    "mexico-city",
                    "墨西哥城",
                    "Mexico City",
                    "城市",
                    19.4326,
                    -99.1332,
                    1.5,
                    "高原巨城保留了阿兹特克遗迹、殖民建筑、壁画和活跃的街头饮食。",
                    Arrays.asList("亡灵节祭坛", "市集鲜花与手工艺", "摔角表演"),
                    Arrays.asList("Taco al Pastor", "玉米粽", "辣巧克力"),
                    "3-5月、10-11月",
                    Arrays.asList("高原", "拉美", "市集")
            ),
            new RegionInfo(
                    "delhi",
                    "德里",
                    "Delhi",
                    "城市",
                    28.6139,
                    77.2090,
                    1.5,
                    "旧德里的巷道、市集香料和新德里的大道建筑呈现出多层印度城市风景。",
                    Arrays.asList("排灯节点灯", "香料市场漫游", "婚礼季街头乐队"),
                    Arrays.asList("黄油鸡", "Chaat 小吃", "香饭"),
                    "10-3月",
                    Arrays.asList("南亚", "香料", "节庆")
            ),
            new RegionInfo(
                    "sydney",
                    "悉尼",
                    "Sydney",
                    "城市",
                    -33.8688,
                    151.2093,
                    1.48,
                    "海港、歌剧院、冲浪海滩和多元移民社区构成开放的滨海生活感。",
                    Arrays.asList("海港跨年烟花", "周末海滩烧烤", "露天市集"),
                    Arrays.asList("澳式肉派", "海鲜拼盘", "Flat White 咖啡"),
                    "9-11月、3-5月",
                    Arrays.asList("海港", "南半球", "户外")
            )
    ));

    public List<RegionInfo> findAll() {
        return regions;
    }

    public Optional<RegionInfo> findById(String id) {
        return regions.stream()
                .filter(region -> region.getId().equalsIgnoreCase(id))
                .findFirst();
    }

    public List<RegionInfo> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return regions;
        }

        String normalized = keyword.toLowerCase(Locale.ROOT).trim();
        return regions.stream()
                .filter(region -> matches(region, normalized))
                .collect(Collectors.toList());
    }

    public List<RegionInfo> findNear(double latitude, double longitude, double zoom) {
        double radiusKm = zoom >= 2.0 ? 1800 : zoom >= 1.5 ? 3200 : 5200;
        return regions.stream()
                .sorted(Comparator.comparingDouble(region -> distanceKm(latitude, longitude, region.getLatitude(), region.getLongitude())))
                .filter(region -> distanceKm(latitude, longitude, region.getLatitude(), region.getLongitude()) <= radiusKm)
                .limit(6)
                .collect(Collectors.toList());
    }

    private boolean matches(RegionInfo region, String keyword) {
        return region.getName().toLowerCase(Locale.ROOT).contains(keyword)
                || region.getEnglishName().toLowerCase(Locale.ROOT).contains(keyword)
                || region.getType().toLowerCase(Locale.ROOT).contains(keyword)
                || region.getTags().stream().anyMatch(tag -> tag.toLowerCase(Locale.ROOT).contains(keyword));
    }

    private double distanceKm(double latA, double lonA, double latB, double lonB) {
        double earthRadiusKm = 6371.0;
        double dLat = Math.toRadians(latB - latA);
        double dLon = Math.toRadians(lonB - lonA);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(latA)) * Math.cos(Math.toRadians(latB))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return earthRadiusKm * c;
    }
}
