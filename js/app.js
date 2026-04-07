const { createApp, ref, computed, onMounted, onUnmounted } = Vue

// ================================================
//  DATA  —— 在这里填写你的真实内容
// ================================================

// --- 照片列表 ---
// src: 本地路径，例如 'assets/photos/01.jpg'
// 若 src 留空，显示渐变色占位图
// size: 'normal' | 'wide' | 'tall' | 'big'
const photosMeta = [
  { src: 'assets/photos/01.jpg', size: 'big',   bg: 'linear-gradient(135deg,#E8A598,#A8B5C5)' },
  { src: 'assets/photos/02.jpg', size: 'normal',bg: 'linear-gradient(135deg,#B5C9B7,#C4A882)' },
  { src: 'assets/photos/03.jpg', size: 'normal',bg: 'linear-gradient(135deg,#A8B5C5,#D4B5C8)' },
  { src: 'assets/photos/04.jpg', size: 'wide',  bg: 'linear-gradient(135deg,#C4A882,#E8A598)' },
  { src: 'assets/photos/05.jpg', size: 'normal',bg: 'linear-gradient(135deg,#D4B5C8,#B5C9B7)' },
  { src: 'assets/photos/06.jpg', size: 'tall',  bg: 'linear-gradient(135deg,#A8C5B5,#A8B5C5)' },
  { src: 'assets/photos/07.jpg', size: 'tall',  bg: 'linear-gradient(135deg,#E8A598,#D4B5C8)' },
  { src: 'assets/photos/08.jpg', size: 'normal',bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: 'assets/photos/09.jpg', size: 'normal',bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: 'assets/photos/10.jpg', size: 'normal',bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
]

// --- 舞蹈视频列表 ---
const videosMeta = [
  { src: '', thumb: 'assets/photos/dance01.jpg', link: 'https://weixin.qq.com/sph/AEwtQcByHg', platform: '微信视频号', bg: 'linear-gradient(135deg,#E8A598,#C4A882)' },
  { src: '', thumb: 'assets/photos/dance02.jpg', link: 'https://weixin.qq.com/sph/AJ4G2hYuud', platform: '微信视频号', bg: 'linear-gradient(135deg,#A8B5C5,#D4B5C8)' },
  { src: '', thumb: 'assets/photos/dance03.jpg', link: 'https://weixin.qq.com/sph/AEoIlxcIRP', platform: '微信视频号', bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance04.jpg', link: 'https://weixin.qq.com/sph/AT7gsAl2iR', platform: '微信视频号', bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance05.jpg', link: 'https://weixin.qq.com/sph/AT0igaFNWc', platform: '微信视频号', bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance06.jpg', link: 'http://xhslink.com/o/6zCJQLX4bJj',    platform: '小红书',     bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance07.jpg', link: 'http://xhslink.com/o/3Qs9g4GcUxu',    platform: '小红书',     bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance08.jpg', link: 'http://xhslink.com/o/4CdBwrh9Dbo',    platform: '小红书',     bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
  { src: '', thumb: 'assets/photos/dance09.jpg', link: 'https://v.douyin.com/_CYkKuUTKrw/ 02/07 ipQ:/ e@O.Kj', platform: '抖音', bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)' },
]

// --- 社交媒体 ---
const socialsMeta = [
  { icon: '📕', url: 'https://xhslink.com/m/1W1Fdq4PL3l' },
  { icon: '🎶', url: 'https://v.douyin.com/CLbswi1o8X0/' },
  { icon: '✉️', url: '' },
]

// ================================================
//  TRANSLATIONS
// ================================================
const i18n = {
  zh: {
    nav: [
      { id: 'about',       label: '关于我' },
      { id: 'education',   label: '教育背景' },
      { id: 'honors',      label: '荣誉墙' },
      { id: 'photography', label: '摄影' },
      { id: 'dance',       label: '舞蹈' },
      { id: 'skills',      label: '兴趣技能' },
      { id: 'contact',     label: '联系我' },
    ],
    hero: {
      greeting: '你好，我是',
      name:     '杜安琦',
      slogan:   '足够想要 就会得的到',
      tags:     ['学生', '舞者', '工程师', '中共党员', '热情小狗'],
      cta:      '了解更多',
    },
    about: {
      title: '关于我',
      sub:   '一个多面的灵魂，用不同方式探索这个世界',
      bio:   '你好！我是杜安琦。在这里，你将看到我的学术旅程、舞台瞬间，以及镜头里的日常风景。',
      meta: [
        { icon: '📍', label: '所在地', value: '中国-北京' },
        { icon: '🎓', label: '专业',   value: '计算机类 网络空间安全-密码学与应用方向' },
        { icon: '📷', label: 'MBTI',   value: 'ESFJ' },
        { icon: '✉️', label: '邮箱',   value: '2736576416@qq.com' },
      ],
    },
    edu: {
      title: '教育背景',
      sub:   '学习是我永不停止的旅程',
      items: [
        {
          year:   '2022 – 至今',
          school: '北京理工大学',
          degree: '本科',
          desc:   '大学很丰富。认识了许多朋友，也做了很多事情。参加过物理实验竞赛，美赛，在学校咖啡屋学会了做咖啡，在大三学会了滑雪，当了两年舞蹈团团长，站上过顶尖舞者的舞台。实习了一段时间，挣了点小钱，出去玩再没向家里要钱。跟了一个好老师，发了篇专利，又发了篇EI。是我很幸福的一段时光......',
        },
        {
          year:   '2016 – 2022',
          school: '北京市第171中学',
          degree: '初中 / 高中 / 全理',
          desc:   '我在这个地方呆了六年，中考那年，我是以全区60名的成绩保送的，快高考时，我有尝试过走舞蹈特长生的道路，最终有些遗憾，幸好高考考的还可以，661的成绩没有给精英班丢人。',
        },
      ],
    },
    honors: {
      title: '荣誉墙',
      sub:   '每一份荣誉，都是努力留下的印记',
      items: [
        // photo: 荣誉相关照片路径，例如 'assets/photos/honor1.jpg'（留空则用渐变色）
        { icon: '🏆', photo: 'assets/photos/honor01.jpg', bg: 'linear-gradient(135deg,#E8A598,#C4A882)', title: '优秀学生', org: '北京理工大学',  year: '2023' },
        { icon: '🥇', photo: 'assets/photos/honor02.jpg', bg: 'linear-gradient(135deg,#A8B5C5,#D4B5C8)', title: '优秀学生干部', org: '北京理工大学',  year: '2024' },
        { icon: '🎖️', photo: 'assets/photos/honor03.jpg', bg: 'linear-gradient(135deg,#B5C9B7,#A8C5B5)', title: '优秀实践团队', org: '北京理工大学',  year: '2025' },
        { icon: '📜', photo: 'assets/photos/honor04.jpg', bg: 'linear-gradient(135deg,#C4A882,#E8A598)', title: '优秀实践团员', org: '北京理工大学',                year: '2025' },
        { icon: '🌟', photo: 'assets/photos/honor05.jpg', bg: 'linear-gradient(135deg,#D4B5C8,#B5C9B7)', title: '文艺体育榜样', org: '北京理工大学',               year: '2023' },
        { icon: '🎗️', photo: 'assets/photos/honor06.jpg', bg: 'linear-gradient(135deg,#A8C5B5,#A8B5C5)', title: '学生领袖榜样', org: '北京理工大学',  year: '2024' },
      ],
    },
    photo: {
      title: '生活记录',
      sub:   '用镜头定格每一个值得被记住的瞬间',
      hint:  '点击图片查看大图 · 了解不一样的我',
    },
    dance: {
      title: '跳舞日记',
      sub:   '舞台是我最诚实的表达方式',
      watch: '前往微信视频号观看',
    },
    skills: {
      title: '兴趣技能',
      sub:   '生活不只一面，热爱没有边界',
      items: [
        { icon: '💃', name: '舞蹈',   desc: '中国舞 民族舞',  color: '#E8A598' },
        { icon: '📷', name: '摄影/剪辑',   desc: '用镜头捕捉美好瞬间',          color: '#A8B5C5' },
        { icon: '✈️', name: '旅行',   desc: '探索不同城市与文化，在路上找到灵感与自己',        color: '#B5C9B7' },
        { icon: '🎵', name: '音乐',   desc: '钢琴九级 ',          color: '#C4A882' },
        { icon: '📚', name: '阅读',   desc: '喜欢看点动物小说',      color: '#D4B5C8' },
        { icon: '🎨', name: '其他',   desc: '啥都会点-画画 滑雪 滑冰 唱歌 吉他...',        color: '#A8C5B5' },
      ],
    },
    footer: {
      connect: '社交媒体',
      rights:  '保留所有权利',
    },
    photos: [
      '敦煌', '北野', '云南', '兰州', '盘锦', '甘孜', '天津', '鸟巢', '20岁', '济南',
    ],
    videos: [
      { title: '陶女',     desc: '洪天舞蹈团专场晚会-独舞' },
      { title: '汉唐',     desc: '北京舞蹈学院玉兰班-原创群舞' },
      { title: '汉族',     desc: '北京理工大学法学院毕业晚会-三人群舞' },
      { title: '傣族',     desc: '北京理工大学大学道晚会-三人群舞' },
      { title: '古典舞',   desc: '北京理工大学深秋歌会-群舞' },
      { title: '现代舞',   desc: '北京大学生舞蹈比赛-群舞' },
      { title: '傣族',     desc: '北京理工大学2025级新生晚会-独舞' },
      { title: '海阳秧歌', desc: '北京理工大学歌咏一二·九晚会-群舞' },
      { title: '敦煌',     desc: '北京理工大学歌咏纪念五四运动舞蹈比赛-原创群舞' },
    ],
    socials: [
      { label: '小红书', name: 'Zzz' },
      { label: '抖音',   name: 'Anqi.' },
      { label: '电话',   name: '13552008048' },
    ],
  },
  en: {
    photos: [
      'Dunhuang', 'Kitano', 'Yunnan', 'Lanzhou', 'Panjin', 'Garzê', 'Tianjin', 'Bird\'s Nest', 'Age 20', 'Jinan',
    ],
    videos: [
      { title: 'Tao Nü',          desc: 'Hongtian Dance Company Gala — Solo' },
      { title: 'Han-Tang',        desc: 'BDA Yulan Class — Original Group Dance' },
      { title: 'Han Ethnic',      desc: 'BIT Law School Graduation Gala — Trio' },
      { title: 'Dai Ethnic',      desc: 'BIT University Road Gala — Trio' },
      { title: 'Classical Dance', desc: 'BIT Deep Autumn Concert — Group Dance' },
      { title: 'Modern Dance',    desc: 'Beijing College Dance Competition — Group Dance' },
      { title: 'Dai Ethnic',      desc: 'BIT 2025 Freshman Gala — Solo' },
      { title: 'Haiyang Yangko',  desc: 'BIT December 9th Singing Gala — Group Dance' },
      { title: 'Dunhuang',        desc: 'BIT May 4th Commemoration Dance Competition — Original Group Dance' },
    ],
    socials: [
      { label: 'Xiaohongshu', name: 'Zzz' },
      { label: 'Douyin',      name: 'Anqi.' },
      { label: 'Phone',       name: '13552008048' },
    ],
  },
}

// ================================================
//  AUTO-TRANSLATE  (MyMemory free API, cached in localStorage)
// ================================================

// Generate a short hash from the zh config to detect content changes
function hashStr(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return h >>> 0
}

// Collect every translatable string in an object tree, return [{path, text}]
function collectStrings(obj, path = '') {
  const result = []
  if (typeof obj === 'string') {
    if (needsTranslation(obj)) result.push({ path, text: obj })
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => result.push(...collectStrings(v, `${path}[${i}]`)))
  } else if (obj && typeof obj === 'object') {
    Object.entries(obj).forEach(([k, v]) => result.push(...collectStrings(v, path ? `${path}.${k}` : k)))
  }
  return result
}

function needsTranslation(s) {
  if (s.length < 2) return false
  if (/^[a-zA-Z0-9\s·\-–,.!?'"@#$%^&*()_+=/\\|<>{}[\]`~]+$/.test(s)) return false  // already latin
  if (/^#[0-9a-fA-F]{3,6}$/.test(s)) return false     // hex color
  if (s.includes('@') && s.includes('.')) return false  // email
  if (/^https?:\/\//.test(s)) return false              // url
  return true
}

// Set a value at a dot/bracket path inside an object
function setAtPath(obj, path, value) {
  const parts = path.replace(/\[(\d+)\]/g, '.$1').split('.')
  let cur = obj
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] === undefined) cur[parts[i]] = {}
    cur = cur[parts[i]]
  }
  cur[parts[parts.length - 1]] = value
}

// Translate a single string via MyMemory (zh → en)
async function translateOne(text) {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=zh|en`
    const ctrl = new AbortController()
    const tid  = setTimeout(() => ctrl.abort(), 6000)
    const res  = await fetch(url, { signal: ctrl.signal })
    clearTimeout(tid)
    const data = await res.json()
    const out  = data?.responseData?.translatedText
    return (out && out !== text) ? out : text
  } catch {
    return text   // fallback: keep original
  }
}

// Build the full English i18n object by translating everything in zh
async function buildEnglish(zhObj) {
  const cacheKey = `angel_en_${hashStr(JSON.stringify(zhObj))}`
  const cached   = localStorage.getItem(cacheKey)
  if (cached) {
    try { return JSON.parse(cached) } catch {}
  }

  // Deep-clone the zh object as starting point, excluding keys with static EN translations
  const zhForTranslation = Object.fromEntries(
    Object.entries(zhObj).filter(([k]) => !['photos', 'videos', 'socials'].includes(k))
  )
  const enObj   = JSON.parse(JSON.stringify(zhObj))
  const entries = collectStrings(zhForTranslation)

  // Translate in parallel batches of 8 to avoid flooding the API
  const BATCH = 8
  for (let i = 0; i < entries.length; i += BATCH) {
    const batch = entries.slice(i, i + BATCH)
    const translated = await Promise.all(batch.map(e => translateOne(e.text)))
    batch.forEach((e, j) => setAtPath(enObj, e.path, translated[j]))
  }

  // Fix hero name: always "Angel" in English
  enObj.hero.name = 'Angel'
  // Merge static English translations for photos/videos/socials
  enObj.photos  = i18n.en.photos
  enObj.videos  = i18n.en.videos
  enObj.socials = i18n.en.socials

  localStorage.setItem(cacheKey, JSON.stringify(enObj))
  return enObj
}

// ================================================
//  APP
// ================================================
createApp({
  setup() {
    const lang        = ref('zh')
    const scrolled    = ref(false)
    const menuOpen    = ref(false)
    const heroCanvas  = ref(null)
    const translating = ref(false)
    const enCache     = ref(null)

    const t = computed(() => {
      if (lang.value === 'en' && enCache.value) return enCache.value
      return i18n.zh
    })

    const photos = computed(() =>
      photosMeta.map((m, i) => ({ ...m, alt: t.value.photos[i] }))
    )
    const videos = computed(() =>
      videosMeta.map((m, i) => ({ ...m, ...t.value.videos[i] }))
    )
    const socials = computed(() =>
      socialsMeta.map((m, i) => ({ ...m, icon: m.icon + t.value.socials[i].label, name: t.value.socials[i].name }))
    )

    async function toggleLang() {
      if (lang.value === 'zh') {
        if (!enCache.value) {
          translating.value = true
          enCache.value = await buildEnglish(i18n.zh)
          translating.value = false
        }
        lang.value = 'en'
        document.documentElement.lang = 'en'
      } else {
        lang.value = 'zh'
        document.documentElement.lang = 'zh-CN'
      }
    }

    // ---- Scroll ----
    function onScroll() {
      scrolled.value = window.scrollY > 40
    }

    // ---- Scroll Reveal ----
    let revealObserver = null
    function initReveal() {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e, i) => {
            if (e.isIntersecting) {
              // Stagger siblings within the same parent
              const siblings = Array.from(e.target.parentElement.querySelectorAll('.reveal'))
              const idx = siblings.indexOf(e.target)
              setTimeout(() => e.target.classList.add('visible'), idx * 80)
              revealObserver.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12 }
      )
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el))
    }

    // ---- Canvas Blob Animation ----
    let animFrame = null
    function initCanvas() {
      const canvas = heroCanvas.value
      if (!canvas) return
      const ctx = canvas.getContext('2d')

      const colors = ['#E8A598', '#A8B5C5', '#B5C9B7', '#C4A882', '#D4B5C8', '#A8C5B5']

      function resize() {
        canvas.width  = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
      }
      resize()
      window.addEventListener('resize', resize)

      const blobs = Array.from({ length: 7 }, (_, i) => ({
        x:   Math.random() * canvas.width,
        y:   Math.random() * canvas.height,
        r:   180 + Math.random() * 220,
        vx:  (Math.random() - 0.5) * 0.45,
        vy:  (Math.random() - 0.5) * 0.45,
        color: colors[i % colors.length],
        alpha: 0.10 + Math.random() * 0.12,
      }))

      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        blobs.forEach(b => {
          b.x += b.vx
          b.y += b.vy
          if (b.x < -b.r) b.x = canvas.width + b.r
          if (b.x > canvas.width + b.r) b.x = -b.r
          if (b.y < -b.r) b.y = canvas.height + b.r
          if (b.y > canvas.height + b.r) b.y = -b.r

          const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
          grad.addColorStop(0, hexToRgba(b.color, b.alpha))
          grad.addColorStop(1, hexToRgba(b.color, 0))
          ctx.beginPath()
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
          ctx.fillStyle = grad
          ctx.fill()
        })
        animFrame = requestAnimationFrame(draw)
      }
      draw()
    }

    function hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return `rgba(${r},${g},${b},${alpha})`
    }

    // ---- Lightbox ----
    const lightbox = ref({ open: false, index: 0 })
    function openLightbox(i)  { lightbox.value = { open: true, index: i } }
    function closeLightbox()  { lightbox.value.open = false }
    function lightboxPrev()   { lightbox.value.index = (lightbox.value.index - 1 + photos.value.length) % photos.value.length }
    function lightboxNext()   { lightbox.value.index = (lightbox.value.index + 1) % photos.value.length }

    // Keyboard nav for lightbox
    function onKeydown(e) {
      if (!lightbox.value.open) return
      if (e.key === 'ArrowLeft')  lightboxPrev()
      if (e.key === 'ArrowRight') lightboxNext()
      if (e.key === 'Escape')     closeLightbox()
    }

    onMounted(() => {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('keydown', onKeydown)
      initReveal()
      initCanvas()
    })

    onUnmounted(() => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeydown)
      if (animFrame) cancelAnimationFrame(animFrame)
      if (revealObserver) revealObserver.disconnect()
    })

    return {
      lang, scrolled, menuOpen, heroCanvas, translating,
      t, toggleLang,
      lightbox, openLightbox, closeLightbox, lightboxPrev, lightboxNext,
      photos, videos, socials,
    }
  }
}).mount('#app')
