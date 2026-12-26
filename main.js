const tabs = [...document.querySelectorAll('[role=tab]')]
const panel = document.querySelector('#feature')
const shot = panel.querySelector('img')
const dialog = document.querySelector('dialog')
const sections = [
  [shot.src, shot.alt, panel.querySelector('h3').textContent, ...[...panel.querySelectorAll('p')].map(p => p.textContent)],
  ['assets/radio.jpg', '無線電多頻段輪巡與模擬通話字幕', '輪流收聽多個頻段',
    '勾選業餘無線電、FRS 或航空頻段。偵測到通話時，自動停留並顯示繁體字幕，通話結束後繼續巡頻。',
    '開啟錄音，可用時間、頻率或逐字稿搜尋並回放。畫面為演練，請僅收聽與記錄獲授權的通訊。'],
  ['assets/rescue.jpg', '台中市災情地圖與模擬回報', '在地圖上核對災情',
    '切換全台 22 縣市，查看雨量及收容所。淹水警戒分開顯示同步與發布時間，NCDR 異常時會查詢水利署備援。',
    '將通話回報整理成事件，逐筆核對人數與物資，再匯出交班摘要。畫面為演練，實際資訊請以主管機關公告為準。']
]
function select(index) {
  tabs.forEach((tab,i) => {
    tab.tabIndex = index===i ? 0 : -1
    tab.setAttribute('aria-selected', String(index===i))
  })
  panel.setAttribute('aria-labelledby', tabs[index].id)
  const [src, alt, title, ...paras] = sections[index]
  shot.src = src
  shot.alt = alt
  panel.querySelector('h3').textContent = title
  panel.querySelectorAll('p').forEach((p,i) => p.textContent = paras[i])
}
tabs.forEach((tab,i) => {
  tab.onclick = () => select(i)
  tab.onkeydown = event => {
    const next = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2}[event.key]
    if(next===undefined) return
    event.preventDefault()
    tabs[next].focus()
    select(next)
  }
})
for (const button of panel.querySelectorAll('button')) button.onclick = () => {
  const image = dialog.querySelector('img')
  image.src = shot.src
  image.alt = dialog.querySelector('strong').textContent = shot.alt
  dialog.showModal()
  dialog.querySelector('.preview').scrollLeft = 0
}
dialog.onclick = e => {if(e.target===dialog) dialog.close()}

// Decorative FM scale with a deterministic trace, independent of the receiver.
const peaks = [[104,14],[112,30],[127,8],[156,57],[256,18],[287,44],[360,17],[402,10],[423,29],[486,12],[506,8],[557,94],[572,9],[616,19],[675,12],[736,24],[792,15],[821,30],[839,11],[923,14],[1054,79],[1090,9],[1154,31],[1209,9],[1267,22]]
let seed=2109
const noise=()=> (seed=seed*16807%2147483647)/2147483647
let path = ''
for (let x=0;x<=1400;x++) {
  let h=noise()**3*5 + noise()*2
  for (const [center,power] of peaks) h+=power/(1+((x-center)/(power>45?2.3:1.5))**2)
  path+=(x?'L':'M')+x+' '+(104-h).toFixed(1)
}
document.querySelector('#signal').setAttribute('d',path)

