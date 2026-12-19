// 全局常量配置
const PROXY_URL = '/proxy/';    // 适用于 Cloudflare, Netlify (带重写), Vercel (带重写)
// const HOPLAYER_URL = 'https://hoplayer.com/index.html';
const SEARCH_HISTORY_KEY = 'videoSearchHistory';
const MAX_HISTORY_ITEMS = 5;

// 密码保护配置
// 注意：PASSWORD 环境变量是必需的，所有部署都必须设置密码以确保安全
const PASSWORD_CONFIG = {
    localStorageKey: 'passwordVerified',  // 存储验证状态的键名
    verificationTTL: 90 * 24 * 60 * 60 * 1000  // 验证有效期（90天，约3个月）
};

// 网站信息配置
const SITE_CONFIG = {
    name: 'LibreTV',
    url: 'https://libretv.is-an.org',
    description: '免费在线视频搜索与观看平台',
    logo: 'image/logo.png',
    version: '1.0.3'
};

// API站点配置
const API_SITES = {
    {
      "name": "光速资源【绿】",
      "url": "http://api.guangsuapi.com/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/guangsuziyuan",
      "isAdult": false
    },
    {
      "name": "红牛资源【绿】",
      "url": "https://www.hongniuzy2.com/api.php/provide/vod",
      "detail": "https://www.hongniuzy2.com",
      "isAdult": false
    },
    {
      "name": "光速资源【绿】",
      "url": "https://api.guangsuapi.com/api.php/provide/vod",
      "detail": "https://api.guangsuapi.com",
      "isAdult": false
    },
    {
      "name": "索尼资源【绿】",
      "url": "https://suoniapi.com/api.php/provide/vod",
      "detail": "https://suoniapi.com",
      "isAdult": false
    },
    {
      "name": "金鹰资源【绿】",
      "url": "http://jyzyapi.com/provide/vod/from/jinyingm3u8",
      "detail": "https://www.ziyuanzu.com/source/jinyingziyuan",
      "isAdult": false
    },
    {
      "name": "牛牛资源【绿】",
      "url": "https://api.niuniuzy.me/api.php/provide/vod",
      "detail": "https://api.niuniuzy.me",
      "isAdult": false
    },
    {
      "name": "U酷资源备用【绿】",
      "url": "https://api.ukuapi88.com/api.php/provide/vod",
      "detail": "https://api.ukuapi88.com",
      "isAdult": false
    },
    {
      "name": "极速资源【绿】",
      "url": "https://jszyapi.com/api.php/provide/vod",
      "detail": "https://jszyapi.com",
      "isAdult": false
    },
    {
      "name": "天涯影视资源站【绿】",
      "url": "https://tyyszyapi.com/api.php/provide/vod",
      "detail": "https://tyyszyapi.com",
      "isAdult": false
    },
    {
      "name": "U酷资源【绿】",
      "url": "https://api.ukuapi.com/api.php/provide/vod",
      "detail": "https://api.ukuapi.com",
      "isAdult": false
    },
    {
      "name": "新浪资源【绿】",
      "url": "https://api.xinlangapi.com/xinlangapi.php/provide/vod",
      "detail": "https://api.xinlangapi.com",
      "isAdult": false
    },
    {
      "name": "无尽资源备用【绿】",
      "url": "https://api.wujinapi.me/api.php/provide/vod",
      "detail": "https://api.wujinapi.me",
      "isAdult": false
    },
    {
      "name": "🎬电影天堂【绿】",
      "url": "http://caiji.dyttzyapi.com/api.php/provide/vod",
      "detail": "http://caiji.dyttzyapi.com",
      "isAdult": false
    },
    {
      "name": "无尽资源【绿】",
      "url": "https://api.wujinapi.com/api.php/provide/vod",
      "detail": "https://api.wujinapi.com",
      "isAdult": false
    },
    {
      "name": "豪华资源备用【绿】",
      "url": "https://hhzyapi.com/api.php/provide/vod",
      "detail": "https://hhzyapi.com",
      "isAdult": false
    },
    {
      "name": "索尼采集站【绿】",
      "url": "https://suonizy.net/api.php/provide/vod",
      "detail": "https://suonizy.net",
      "isAdult": false
    },
    {
      "name": "紅牛資源【绿】",
      "url": "http://hongniuzy2.com/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/hongniuziyuan",
      "isAdult": false
    },
    {
      "name": "电影天堂【绿】",
      "url": "https://caiji.dyttzyapi.com/api.php/provide/vod",
      "detail": "https://caiji.dyttzyapi.com",
      "isAdult": false
    },
    {
      "name": "🎬魔都动漫【绿】",
      "url": "https://caiji.moduapi.cc/api.php/provide/vod",
      "detail": "https://caiji.moduapi.cc",
      "isAdult": false
    },
    {
      "name": "速播资源【绿】",
      "url": "https://subocaiji.com/api.php/provide/vod",
      "detail": "https://subocaiji.com",
      "isAdult": false
    },
    {
      "name": "🎬金鹰点播【绿】",
      "url": "https://jyzyapi.com/provide/vod/from/jinyingyun",
      "detail": "https://jinyingzy.com",
      "isAdult": false
    },
    {
      "name": "🎬暴风资源【绿】",
      "url": "https://bfzy2.tv/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/🎬baofengziyuan",
      "isAdult": false
    },
    {
      "name": "🎬暴风资源【绿】",
      "url": "https://bfzyapi.com/api.php/provide/vod",
      "detail": "https://bfzy.tv",
      "isAdult": false
    },
    {
      "name": "360【绿】",
      "url": "https://360zy.com/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/360",
      "isAdult": false
    },
    {
      "name": "🎬-爱奇艺-【绿】",
      "url": "https://iqiyizyapi.com/api.php/provide/vod",
      "detail": "https://iqiyizyapi.com",
      "isAdult": false
    },
    {
      "name": "非凡资源备用【绿】",
      "url": "https://api.ffzyapi.com/api.php/provide/vod",
      "detail": "https://api.ffzyapi.com",
      "isAdult": false
    },
    {
      "name": "非凡资源【绿】",
      "url": "https://cj.ffzyapi.com/api.php/provide/vod",
      "detail": "https://cj.ffzyapi.com",
      "isAdult": false
    },
    {
      "name": "速播资源站【绿】",
      "url": "https://www.suboziyuan.net/api.php/provide/vod",
      "detail": "https://www.suboziyuan.net",
      "isAdult": false
    },
    {
      "name": "优质资源【绿】",
      "url": "https://api.yyzy-tv.vip/inc/apijson.php",
      "detail": "https://www.ziyuanzu.com/source/youzhiziyuan",
      "isAdult": false
    },
    {
      "name": "1080资源库【绿】",
      "url": "https://api.1080zyku.com/inc/apijson.php",
      "detail": "https://api.1080zyku.com",
      "isAdult": false
    },
    {
      "name": "豪华资源站【绿】",
      "url": "https://haohuazy.com/api.php/provide/vod",
      "detail": "https://haohuazy.com",
      "isAdult": false
    },
    {
      "name": "茅台资源站【绿】",
      "url": "https://mtzy5.com/api.php/provide/vod",
      "detail": "https://mtzy5.com",
      "isAdult": false
    },
    {
      "name": "量子資源【绿】",
      "url": "http://cj.lziapi.com/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/liangziziyuan",
      "isAdult": false
    },
    {
      "name": "非凡资源备用2【绿】",
      "url": "https://ffzy5.tv/api.php/provide/vod",
      "detail": "https://ffzy5.tv",
      "isAdult": false
    },
    {
      "name": "茅台资源【绿】",
      "url": "https://caiji.maotaizy.cc/api.php/provide/vod",
      "detail": "https://caiji.maotaizy.cc",
      "isAdult": false
    },
    {
      "name": "番茄资源站【绿】",
      "url": "https://fqzy.me/api.php/provide/vod",
      "detail": "https://fqzy.me",
      "isAdult": false
    },
    {
      "name": "量子资源【绿】",
      "url": "https://cj.lziapi.com/api.php/provide/vod",
      "detail": "https://cj.lziapi.com",
      "isAdult": false
    },
    {
      "name": "速播资源备用【绿】",
      "url": "https://subocj.com/api.php/provide/vod",
      "detail": "https://subocj.com",
      "isAdult": false
    },
    {
      "name": "鸭鸭资源站【绿】",
      "url": "https://cj.yayazy.net/api.php/provide/vod",
      "detail": "https://cj.yayazy.net",
      "isAdult": false
    },
    {
      "name": "百度资源【绿】",
      "url": "https://api.apibdzy.com/api.php/provide/vod",
      "detail": "https://api.apibdzy.com",
      "isAdult": false
    },
    {
      "name": "樱花资源站【绿】",
      "url": "https://m3u8.apiyhzy.com/api.php/provide/vod",
      "detail": "https://m3u8.apiyhzy.com",
      "isAdult": false
    },
    {
      "name": "量子资源备用【绿】",
      "url": "https://cj.lzcaiji.com/api.php/provide/vod",
      "detail": "https://cj.lzcaiji.com",
      "isAdult": false
    },
    {
      "name": "艾旦资源【绿】",
      "url": "https://lovedan.net/api.php/provide/vod",
      "detail": "https://lovedan.net",
      "isAdult": false
    },
    {
      "name": "如意资源【绿】",
      "url": "https://cj.rycjapi.com/api.php/provide/vod",
      "detail": "https://cj.rycjapi.com",
      "isAdult": false
    },
    {
      "name": "艾旦影视【绿】",
      "url": "http://lovedan.net/api.php/provide/vod",
      "detail": "https://www.ziyuanzu.com/source/aidanyingshi",
      "isAdult": false
    },
    
};

// 定义合并方法
function extendAPISites(newSites) {
    Object.assign(API_SITES, newSites);
}

// 暴露到全局
window.API_SITES = API_SITES;
window.extendAPISites = extendAPISites;


// 添加聚合搜索的配置选项
const AGGREGATED_SEARCH_CONFIG = {
    enabled: true,             // 是否启用聚合搜索
    timeout: 8000,            // 单个源超时时间（毫秒）
    maxResults: 10000,          // 最大结果数量
    parallelRequests: true,   // 是否并行请求所有源
    showSourceBadges: true    // 是否显示来源徽章
};

// 抽象API请求配置
const API_CONFIG = {
    search: {
        // 只拼接参数部分，不再包含 /api.php/provide/vod/
        path: '?ac=videolist&wd=',
        pagePath: '?ac=videolist&wd={query}&pg={page}',
        maxPages: 50, // 最大获取页数
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            'Accept': 'application/json'
        }
    },
    detail: {
        // 只拼接参数部分
        path: '?ac=videolist&ids=',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
            'Accept': 'application/json'
        }
    }
};

// 优化后的正则表达式模式
const M3U8_PATTERN = /\$https?:\/\/[^"'\s]+?\.m3u8/g;

// 添加自定义播放器URL
const CUSTOM_PLAYER_URL = 'player.html'; // 使用相对路径引用本地player.html

// 增加视频播放相关配置
const PLAYER_CONFIG = {
    autoplay: true,
    allowFullscreen: true,
    width: '100%',
    height: '600',
    timeout: 15000,  // 播放器加载超时时间
    filterAds: true,  // 是否启用广告过滤
    autoPlayNext: true,  // 默认启用自动连播功能
    adFilteringEnabled: true, // 默认开启分片广告过滤
    adFilteringStorage: 'adFilteringEnabled' // 存储广告过滤设置的键名
};

// 增加错误信息本地化
const ERROR_MESSAGES = {
    NETWORK_ERROR: '网络连接错误，请检查网络设置',
    TIMEOUT_ERROR: '请求超时，服务器响应时间过长',
    API_ERROR: 'API接口返回错误，请尝试更换数据源',
    PLAYER_ERROR: '播放器加载失败，请尝试其他视频源',
    UNKNOWN_ERROR: '发生未知错误，请刷新页面重试'
};

// 添加进一步安全设置
const SECURITY_CONFIG = {
    enableXSSProtection: true,  // 是否启用XSS保护
    sanitizeUrls: true,         // 是否清理URL
    maxQueryLength: 100,        // 最大搜索长度
    // allowedApiDomains 不再需要，因为所有请求都通过内部代理
};

// 添加多个自定义API源的配置
const CUSTOM_API_CONFIG = {
    separator: ',',           // 分隔符
    maxSources: 5,            // 最大允许的自定义源数量
    testTimeout: 5000,        // 测试超时时间(毫秒)
    namePrefix: 'Custom-',    // 自定义源名称前缀
    validateUrl: true,        // 验证URL格式
    cacheResults: true,       // 缓存测试结果
    cacheExpiry: 5184000000,  // 缓存过期时间(2个月)
    adultPropName: 'isAdult' // 用于标记成人内容的属性名
};

// 隐藏内置黄色采集站API的变量
const HIDE_BUILTIN_ADULT_APIS = false;
